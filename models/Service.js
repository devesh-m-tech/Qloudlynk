import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  serviceId:   { type: String, required: true, unique: true }, // e.g. "web-app-dev"
  emoji:       { type: String, default: '' },
  title:       { type: String, required: true },
  tagline:     { type: String, default: '' },
  description: { type: String, default: '' },
  features:    { type: [String], default: [] },
  status:      { type: String, enum: ['active', 'inactive'], default: 'active' },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Service', serviceSchema);