import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  companyName:  { type: String, default: 'Qloudlynk Technologies' },
  tagline:      { type: String, default: '' },
  description:  { type: String, default: '' },
  email:        { type: String, default: '' },
  phone:        { type: String, default: '' },
  address:      { type: String, default: '' },
  website:      { type: String, default: '' },
  facebook:     { type: String, default: '' },
  twitter:      { type: String, default: '' },
  linkedin:     { type: String, default: '' },
  instagram:    { type: String, default: '' },
  github:       { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Settings', settingsSchema);