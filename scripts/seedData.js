import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Service   from '../models/Service.js';
import Portfolio from '../models/Portfolio.js';
import Career    from '../models/Career.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

await mongoose.connect(process.env.MONGODB_URI, {
  tls: true,
  tlsAllowInvalidCertificates: true,
});
console.log('✅ MongoDB connected');


// ── Services ──────────────────────────────────────────
await Service.deleteMany({});
await Service.insertMany([
  { serviceId: 'software-dev',     emoji: '💻', title: 'Software Development',    tagline: 'From idea to production',      description: 'We architect and build robust, scalable software systems tailored to your business needs.',                                        features: ['Custom enterprise applications','API design & development','Microservices architecture','Legacy system modernization'], order: 1 },
  { serviceId: 'web-app-dev',      emoji: '🌐', title: 'Web Application Dev',      tagline: 'Pixel-perfect. Performant.',   description: 'High-performance web apps built with modern frameworks, obsessing over speed, accessibility, and UX.',                            features: ['React / Next.js applications','Progressive Web Apps','Real-time dashboards','E-commerce platforms'], order: 2 },
  { serviceId: 'mobile-dev',       emoji: '📱', title: 'Mobile App Development',   tagline: 'Native feel. Cross-platform.', description: 'Beautiful, fast mobile apps for iOS and Android using React Native and Flutter.',                                                features: ['iOS & Android apps','React Native & Flutter','Offline-first architecture','App Store optimization'], order: 3 },
  { serviceId: 'digital-marketing',emoji: '📈', title: 'Digital Marketing',        tagline: 'Growth that compounds.',       description: 'Data-driven marketing that drives real results — from SEO to paid acquisition.',                                                  features: ['SEO & content strategy','Google & Meta Ads','Email marketing automation','Analytics & reporting'], order: 4 },
  { serviceId: 'ui-ux-design',     emoji: '🎨', title: 'UI/UX Design',             tagline: 'Design that converts.',        description: 'Research-backed design that delights users and turns complex workflows into simple experiences.',                                  features: ['User research & personas','Wireframing & prototyping','Design systems','Figma handoff'], order: 5 },
  { serviceId: 'cloud-solutions',  emoji: '☁️', title: 'Cloud Solutions',          tagline: 'Scale without limits.',        description: 'Cloud architecture that grows with you across AWS, GCP, and Azure.',                                                             features: ['Cloud migration strategy','AWS / GCP / Azure','Kubernetes & Docker','24/7 monitoring'], order: 6 },
]);
console.log('✅ Services seeded');

// ── Portfolio ─────────────────────────────────────────
await Portfolio.deleteMany({});
await Portfolio.insertMany([
  { portfolioId: 'finpulse',    title: 'FinPulse',    category: 'Web Application',      description: 'Real-time financial analytics dashboard for investment firms managing $2B+ in assets.',              techStack: ['React','Node.js','PostgreSQL','Redis'],             outcome: '40% faster reporting',     year: '2024', featured: true  },
  { portfolioId: 'orbitmeds',   title: 'OrbitMeds',   category: 'Mobile App',           description: 'HIPAA-compliant medication management app. 200k+ active users across 1 countries.',                 techStack: ['React Native','Python','FastAPI','AWS'],            outcome: '200k+ active users',       year: '2024', featured: true  },
  { portfolioId: 'storeflow',   title: 'StoreFlow',   category: 'E-Commerce',           description: 'Headless commerce platform handling 50k+ daily transactions across 8 regional markets.',            techStack: ['Next.js','Shopify API','Stripe','Vercel'],          outcome: '$12M+ revenue processed',  year: '2023', featured: true  },
  { portfolioId: 'cloudops-hub',title: 'CloudOps Hub',category: 'Cloud Infrastructure', description: 'Internal DevOps platform that reduced deployment time by 60% for a 500-person org.',               techStack: ['Go','Kubernetes','Terraform','AWS'],                outcome: '60% faster deployments',   year: '2023', featured: false },
  { portfolioId: 'brandlens',   title: 'BrandLens',   category: 'UI/UX Design',         description: 'Complete design system for a Series B SaaS company shipped in 6 weeks with 200+ components.',     techStack: ['Figma','Storybook','React','Radix UI'],             outcome: '200+ components shipped',  year: '2023', featured: false },
  { portfolioId: 'growthlab',   title: 'GrowthLab',   category: 'Digital Marketing',    description: 'Full-funnel growth marketing for a B2B SaaS startup. 3x pipeline growth in 6 months.',            techStack: ['HubSpot','Google Ads','Segment','Metabase'],        outcome: '3x pipeline growth',       year: '2024', featured: false },
]);
console.log('✅ Portfolio seeded');

// ── Careers ───────────────────────────────────────────
await Career.deleteMany({});
await Career.insertMany([
  { careerId: 'sr-react-engineer', title: 'Senior React Engineer',      department: 'Engineering',   location: 'Remote',          type: 'Full-time', salary: 'GOOD SALARY', description: 'Lead frontend architecture on client projects and mentor junior engineers.',                                              requirements: ['1+ years of React in production','Deep Next.js & TypeScript knowledge','Testing expertise (Jest, Playwright)','Strong communication skills'], tag: 'Hot'    },
  { careerId: 'product-designer',  title: 'Product Designer',           department: 'Design',        location: 'Remote / Hybrid', type: 'Full-time', salary: 'GOOD SALARY', description: 'Own end-to-end design for client products — from user research to polished Figma handoff.',                               requirements: ['1+ years of product design','Expert-level Figma skills','Portfolio with shipped products','Front-end constraint familiarity'],               tag: 'New'    },
  { careerId: 'devops-engineer',   title: 'DevOps / Cloud Engineer',    department: 'Infrastructure',location: 'Remote',          type: 'Full-time', salary: 'GOOD SALARY', description: 'Design and manage cloud infrastructure for clients. Build CI/CD pipelines and ensure reliability.',                       requirements: ['1+ years DevOps / SRE experience','Kubernetes & Terraform hands-on','AWS or GCP certification preferred','Python or Go scripting'],           tag: 'Urgent' },
  { careerId: 'growth-marketer',   title: 'Growth Marketing Manager',   department: 'Marketing',     location: 'Remote',          type: 'Full-time', salary: 'GOOD SALARY', description: 'Own client acquisition — paid, organic, and partnerships. Full ownership of growth roadmap.',                              requirements: ['1+ years B2B growth marketing','HubSpot, Segment, GA4 expertise','Strong analytics & SQL skills','Technical audience experience'],           tag: ''       },
]);
console.log('✅ Careers seeded');

process.exit(0);