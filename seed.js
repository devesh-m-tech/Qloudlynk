import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import Service from './models/Service.js';
import Portfolio from './models/Portfolio.js';
import Settings from './models/Settings.js';
import connectDB from './config/database.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('\n✓ Connected to MongoDB\n');

    // Clear existing data
    await Admin.deleteMany({});
    await Service.deleteMany({});
    await Portfolio.deleteMany({});
    await Settings.deleteMany({});

    // Create default admin user
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@qloudlynk.com',
      password: 'Admin@123456',
      fullName: 'Admin User',
      role: 'super-admin',
      isActive: true,
    });
    console.log('✓ Admin user created');
    console.log(`  Email: ${admin.email}`);
    console.log(`  Password: Admin@123456 (Change this after first login)\n`);

    // Create default settings
    const settings = await Settings.create({
      companyName: 'Qloudlynk Technologies',
      companyEmail: 'hello@qloudlynk.com',
      contactPhone: '+15551234567',
      address: '123 Tech Street, Silicon Valley',
      city: 'San Francisco',
      country: 'United States',
      zipCode: '94105',
      websiteDescription: 'Qloudlynk Technologies - Your trusted tech partner for web & mobile solutions',
      footerText: '© 2026 Qloudlynk Technologies. All rights reserved.',
      socialLinks: {
        facebook: 'https://facebook.com/qloudlynk',
        twitter: 'https://twitter.com/qloudlynk',
        linkedin: 'https://linkedin.com/company/qloudlynk',
        instagram: 'https://instagram.com/qloudlynk',
        github: 'https://github.com/qloudlynk',
      },
    });
    console.log('✓ Settings initialized\n');

    // Sample services
    const services = [
      {
        title: 'Web Development',
        description: 'Custom web applications built with modern technologies like React, Vue, and Node.js',
        icon: 'globe',
        image: null,
        order: 1,
      },
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform mobile applications for iOS and Android',
        icon: 'smartphone',
        image: null,
        order: 2,
      },
      {
        title: 'Cloud Solutions',
        description: 'Secure cloud infrastructure and deployment solutions using AWS, GCP, and Azure',
        icon: 'cloud',
        image: null,
        order: 3,
      },
      {
        title: 'UI/UX Design',
        description: 'Beautiful and intuitive user interfaces designed with user experience in mind',
        icon: 'palette',
        image: null,
        order: 4,
      },
    ];

    await Service.insertMany(services);
    console.log(`✓ ${services.length} sample services created\n`);

    // Sample portfolios
    const portfolios = [
      {
        projectTitle: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with payment gateway integration',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        category: 'web',
        projectURL: 'https://example-ecommerce.com',
        order: 1,
      },
      {
        projectTitle: 'Fitness Tracking App',
        description: 'Mobile app for tracking workouts and nutrition with social features',
        technologies: ['React Native', 'Firebase', 'Node.js'],
        category: 'mobile',
        projectURL: 'https://example-fitness.com',
        order: 2,
      },
      {
        projectTitle: 'Real Estate Portal',
        description: 'Property listing and management portal with advanced search and filters',
        technologies: ['Vue.js', 'Django', 'PostgreSQL'],
        category: 'web',
        projectURL: 'https://example-realestate.com',
        order: 3,
      },
    ];

    await Portfolio.insertMany(portfolios);
    console.log(`✓ ${portfolios.length} sample portfolio projects created\n`);

    console.log('✓✓✓ Database seeded successfully! ✓✓✓\n');
    console.log('You can now login to the admin panel with:');
    console.log('  Email: admin@qloudlynk.com');
    console.log('  Password: Admin@123456\n');

    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
