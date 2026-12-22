import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { adminOnly, json, sameOrigin } from '@/lib/api';
import { clean, esc } from '@/lib/validate';
import { sendMail } from '@/lib/mailer';

export const POST = adminOnly(async (req, { params }) => {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return json({ error: 'Not found' }, 404);
  const b = await req.json();
  const subject = clean(b.subject, 200) || 'Re: your enquiry - Magikarp';
  const body = clean(b.body, 5000);
  if (body.length < 2) return json({ error: 'Write a message' }, 422);
  await connectDB();
  const doc = await Enquiry.findById(id);
  if (!doc) return json({ error: 'Not found' }, 404);
  const sent = await sendMail({
    to: doc.email,
    subject,
    text: body,
    html: `<div style="white-space:pre-wrap">${esc(body)}</div>`,
  });
  if (!sent) return json({ error: 'SMTP is not configured on the server' }, 503);
  doc.replies.push({ subject, body });
  if (doc.status === 'new') doc.status = 'in_progress';
  await doc.save();
  return json({ ok: true });
});
