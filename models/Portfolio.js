import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  portfolioId: { type: String, required: true, unique: true }, // e.g. "finpulse"
  title:       { type: String, required: true },
  category:    { type: String, default: '' },
  description: { type: String, default: '' },
  techStack:   { type: [String], default: [] },
  outcome:     { type: String, default: '' },
  year:        { type: String, default: '' },
  featured:    { type: Boolean, default: false },
  status:      { type: String, enum: ['active', 'inactive'], default: 'active' },
}, { timestamps: true });

export default mongoose.model('Portfolio', portfolioSchema);