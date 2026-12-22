import { connectDB } from '@/lib/mongodb';
import Setting from '@/models/Setting';
import { adminOnly, json, sameOrigin } from '@/lib/api';
import { getSettings, EDITABLE_KEYS } from '@/lib/settings';
import { clean } from '@/lib/validate';

export const GET = adminOnly(async () => json(await getSettings()));

export const PUT = adminOnly(async (req) => {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  const b = await req.json();
  const values = {};
  for (const k of EDITABLE_KEYS) {
    if (!(k in b)) continue;
    values[k] = k === 'chatbotEnabled' ? Boolean(b[k]) : clean(b[k], k === 'heroSub' ? 400 : 200);
  }
  if (values.whatsapp) values.whatsapp = values.whatsapp.replace(/\D/g, '');
  await connectDB();
  await Setting.findOneAndUpdate({ key: 'site' }, { $set: Object.fromEntries(Object.entries(values).map(([k, v]) => [`values.${k}`, v])) }, { upsert: true });
  return json(await getSettings());
});
