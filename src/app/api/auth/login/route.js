import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { signToken, COOKIE, cookieOptions } from '@/lib/auth';
import { json, sameOrigin, clientIp } from '@/lib/api';
import { rateLimit } from '@/lib/rateLimit';
import { isEmail } from '@/lib/validate';

// Real hash computed once, so timing is similar when the user does not exist.
const DUMMY = bcrypt.hashSync('not-a-real-password', 12);

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  if (!rateLimit(`login:${clientIp(req)}`, 8, 15 * 60 * 1000)) return json({ error: 'Too many attempts. Try again later.' }, 429);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  const { email, password } = body || {};
  if (!isEmail(email) || typeof password !== 'string' || password.length > 200) return json({ error: 'Invalid credentials' }, 401);
  try {
    await connectDB();
    const user = await User.findOne({ email: email.toLowerCase() });
    const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY);
    if (!user || !ok) return json({ error: 'Invalid credentials' }, 401);
    const token = await signToken({ sub: String(user._id), email: user.email, role: user.role });
    const res = json({ ok: true });
    res.cookies.set(COOKIE, token, cookieOptions);
    return res;
  } catch (e) {
    console.error(e);
    return json({ error: 'Server error' }, 500);
  }
}
