import mongoose from 'mongoose';

const ChatLogSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    messages: [{ role: { type: String, enum: ['user', 'assistant'] }, content: String, at: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);

export default mongoose.models.ChatLog || mongoose.model('ChatLog', ChatLogSchema);
