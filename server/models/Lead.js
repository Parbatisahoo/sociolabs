import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    brand: { type: String, trim: true, default: '' },
    service: { type: String, required: true },
    message: { type: String, trim: true, default: '' },
    region: { type: String, enum: ['india', 'international'], default: 'india' },
    ip: String,
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);