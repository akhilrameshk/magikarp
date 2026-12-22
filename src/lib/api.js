import { NextResponse } from 'next/server';
import { getAdmin } from './auth';

export const json = (data, status = 200) => NextResponse.json(data, { status });

// Wrap an admin-only handler (defence in depth; middleware also checks).
export function adminOnly(handler) {
  return async (req, ctx) => {
    const admin = await getAdmin();
    if (!admin) return json({ error: 'Unauthorized' }, 401);
    try {
      return await handler(req, ctx, admin);
    } catch (e) {
      console.error(e);
      return json({ error: 'Server error' }, 500);
    }
  };
}

// Same-origin check for state-changing requests (CSRF hardening on top of SameSite).
export function sameOrigin(req) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const host = req.headers.get('host');
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export const clientIp = (req) => (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
