// Usage: set ADMIN_EMAIL / ADMIN_PASSWORD in .env.local then run: npm run create-admin
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local');
  process.exit(1);
}
if (ADMIN_PASSWORD.length < 10) {
  console.error('Use a password of at least 10 characters');
  process.exit(1);
}
await mongoose.connect(MONGODB_URI);
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema(
  { email: { type: String, unique: true, lowercase: true }, passwordHash: String, role: { type: String, default: 'admin' } },
  { timestamps: true }
));
const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
await User.findOneAndUpdate({ email: ADMIN_EMAIL.toLowerCase() }, { passwordHash, role: 'admin' }, { upsert: true });
console.log('Admin ready:', ADMIN_EMAIL, '- now remove ADMIN_PASSWORD from .env.local');
await mongoose.disconnect();
