import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { adminOnly, json, sameOrigin } from '@/lib/api';
import { clean } from '@/lib/validate';

const bad = (id) => !mongoose.isValidObjectId(id);

export const GET = adminOnly(async (_req, { params }) => {
  const { id } = await params;
  if (bad(id)) return json({ error: 'Not found' }, 404);
  await connectDB();
  const doc = await Enquiry.findById(id).lean();
  return doc ? json(doc) : json({ error: 'Not found' }, 404);
});

export const PATCH = adminOnly(async (req, { params }) => {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  const { id } = await params;
  if (bad(id)) return json({ error: 'Not found' }, 404);
  const b = await req.json();
  await connectDB();
  const update = {};
  if (['new', 'in_progress', 'closed'].includes(b.status)) update.$set = { status: b.status };
  const note = clean(b.note, 1000);
  if (note) update.$push = { notes: { text: note } };
  if (!Object.keys(update).length) return json({ error: 'Nothing to update' }, 400);
  const doc = await Enquiry.findByIdAndUpdate(id, update, { new: true }).lean();
  return doc ? json(doc) : json({ error: 'Not found' }, 404);
});

export const DELETE = adminOnly(async (req, { params }) => {
  if (!sameOrigin(req)) return json({ error: 'Bad request' }, 400);
  const { id } = await params;
  if (bad(id)) return json({ error: 'Not found' }, 404);
  await connectDB();
  await Enquiry.findByIdAndDelete(id);
  return json({ ok: true });
});
