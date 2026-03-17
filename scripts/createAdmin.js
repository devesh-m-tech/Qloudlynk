import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Admin from '../models/Admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

// ← use MONGODB_URI to match your .env
await mongoose.connect(process.env.MONGODB_URI);

const exists = await Admin.findOne({ email: 'admin@gmail.com' });

if (exists) {
  console.log('⚠️  Admin already exists.');
} else {
  await Admin.create({
    name:     'Super Admin',
    email:    'admin@gmail.com',
    password: 'admin123',
  });
  console.log('✅ Admin created successfully.');
}

process.exit(0);