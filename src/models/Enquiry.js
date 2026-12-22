import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 160 },
    projectType: { type: String, trim: true, maxlength: 80 },
    budget: { type: String, trim: true, maxlength: 60 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    status: { type: String, enum: ['new', 'in_progress', 'closed'], default: 'new', index: true },
    notes: [{ text: String, at: { type: Date, default: Date.now } }],
    replies: [{ subject: String, body: String, at: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);
EnquirySchema.index({ name: 'text', email: 'text', message: 'text', company: 'text' });

export default mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
