import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const COOKIE = 'mk_admin';
const secret = () => {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 24) throw new Error('JWT_SECRET missing or too short');
  return new TextEncoder().encode(s);
};

export async function signToken(payload) {
  return new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('8h').sign(secret());
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload;
  } catch {
    return null;
  }
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 8,
};

// For route handlers: returns the admin payload or null.
export async function getAdmin() {
  const c = (await cookies()).get(COOKIE)?.value;
  return c ? verifyToken(c) : null;
}
