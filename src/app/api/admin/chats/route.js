import { connectDB } from '@/lib/mongodb';
import ChatLog from '@/models/ChatLog';
import { adminOnly, json } from '@/lib/api';

export const GET = adminOnly(async () => {
  await connectDB();
  const items = await ChatLog.find().sort({ updatedAt: -1 }).limit(100).lean();
  return json({ items });
});
