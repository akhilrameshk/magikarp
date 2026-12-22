import { connectDB } from './mongodb';
import Setting from '@/models/Setting';
import { siteDefaults } from './siteConfig';

export const EDITABLE_KEYS = ['whatsapp', 'email', 'phone', 'address', 'heroTitle', 'heroSub', 'chatbotEnabled'];

export async function getSettings() {
  try {
    await connectDB();
    const doc = await Setting.findOne({ key: 'site' }).lean();
    return { ...siteDefaults, ...(doc?.values || {}) };
  } catch {
    return { ...siteDefaults }; // site still renders if DB is not reachable
  }
}
