import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      match: [/^\w+([._-]?\w+)*@\w+([._-]?\w+)*(\.\w{2,3})+$/, 'Invalid email format'],
    },
    company: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    service: {
      type: String,
      enum: [
        'software-dev',
        'web-app-dev',
        'mobile-dev',
        'digital-marketing',
        'ui-ux-design',
        'cloud-solutions',
        '',
      ],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      minlength: [10, 'Message must be at least 10 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'viewed', 'replied', 'archived'],
      default: 'new',
    },
    ipAddress: String,
    userAgent: String,
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
contactSchema.index({ email: 1, createdAt: -1 });

export default mongoose.model('Contact', contactSchema);
