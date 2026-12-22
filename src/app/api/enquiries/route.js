import { connectDB } from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { json, sameOrigin, clientIp } from '@/lib/api';
import { rateLimit } from '@/lib/rateLimit';
import { clean, isEmail, esc } from '@/lib/validate';
import { sendMail } from '@/lib/mailer';
import { getSettings } from '@/lib/settings';

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  if (!rateLimit(`enq:${clientIp(req)}`, 5, 60 * 60 * 1000)) return json({ error: 'Too many requests. Please try again later.' }, 429);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  if (b.website) return json({ ok: true }); // honeypot: bots fill this hidden field

  const data = {
    name: clean(b.name, 120),
    email: clean(b.email, 200),
    phone: clean(b.phone, 40),
    company: clean(b.company, 160),
    projectType: clean(b.projectType, 80),
    budget: clean(b.budget, 60),
    message: clean(b.message, 4000),
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your name';
  if (!isEmail(data.email)) errors.email = 'Please enter a valid email';
  if (data.message.length < 10) errors.message = 'Please tell us a little more (min 10 characters)';
  if (Object.keys(errors).length) return json({ error: 'Validation failed', errors }, 422);

  try {
    await connectDB();
    const doc = await Enquiry.create(data);
    const site = await getSettings();
    const notify = process.env.NOTIFY_EMAIL || site.email;
    // Emails are best-effort: the enquiry is already saved.
    Promise.allSettled([
      sendMail({
        to: notify,
        replyTo: data.email,
        subject: `New enquiry from ${data.name}`,
        html: `<h3>New enquiry</h3><p><b>${esc(data.name)}</b> &lt;${esc(data.email)}&gt; ${esc(data.phone)}</p>
          <p>Company: ${esc(data.company)} | Type: ${esc(data.projectType)} | Budget: ${esc(data.budget)}</p>
          <p style="white-space:pre-wrap">${esc(data.message)}</p><p>ID: ${doc._id}</p>`,
      }),
      sendMail({
        to: data.email,
        subject: 'We received your enquiry - Magikarp',
        html: `<p>Hi ${esc(data.name)},</p><p>Thanks for contacting Magikarp. We have received your enquiry and will reply soon.</p><p>- Team Magikarp</p>`,
      }),
    ]).catch(() => {});
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: 'Could not save your enquiry. Please use WhatsApp instead.' }, 500);
  }
}
