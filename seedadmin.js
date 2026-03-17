import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

dotenv.config();

async function seed() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!\n');

    const db = mongoose.connection.db;
    const collection = db.collection('admins');

    // Remove existing
    await collection.deleteMany({ email: 'admin@qloudlynk.com' });

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash('Admin@123456', salt);

    await collection.insertOne({
      username: 'admin',
      email: 'admin@qloudlynk.com',
      password: hashedPassword,
      fullName: 'Qloudlynk Admin',
      role: 'super-admin',
      isActive: true,
      lastLogin: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log('✅ Admin created successfully!');
    console.log('─────────────────────────────────');
    console.log('  Email    : admin@qloudlynk.com');
    console.log('  Password : Admin@123456');
    console.log('─────────────────────────────────\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

seed();