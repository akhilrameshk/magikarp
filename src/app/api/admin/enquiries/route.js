import { connectDB } from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { adminOnly, json } from '@/lib/api';

export const GET = adminOnly(async (req) => {
  const sp = new URL(req.url).searchParams;
  const status = sp.get('status');
  const q = (sp.get('q') || '').slice(0, 100);
  const page = Math.max(1, parseInt(sp.get('page') || '1', 10));
  const limit = 20;
  const filter = {};
  if (['new', 'in_progress', 'closed'].includes(status)) filter.status = status;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { email: rx }, { company: rx }, { message: rx }];
  }
  await connectDB();
  const [items, total, counts] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).select('-notes -replies').lean(),
    Enquiry.countDocuments(filter),
    Enquiry.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
  ]);
  return json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)), counts: Object.fromEntries(counts.map((c) => [c._id, c.n])) });
});
