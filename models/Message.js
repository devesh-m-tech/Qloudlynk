import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  phone:   { type: String, default: '' },
  company: { type: String, default: '' },
  service: { type: String, required: true },
  subject: { type: String, default: '' },
  message: { type: String, required: true },
  status:  { type: String, enum: ['unread', 'read', 'replied', 'archived'], default: 'unread' },
}, { timestamps: true });

export default mongoose.model('Message', messageSchema);