import mongoose from 'mongoose';

// Single document holding editable contact info + homepage copy.
const SettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    values: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
