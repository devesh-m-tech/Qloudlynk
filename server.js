import express        from 'express';
import cors           from 'cors';
import mongoose       from 'mongoose';
import dotenv         from 'dotenv';
import authRoutes      from './routes/auth.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import messageRoutes   from './routes/messageRoutes.js';
import serviceRoutes   from './routes/serviceRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import contactRoutes   from './routes/contactRoutes.js';
import careerRoutes    from './routes/careerRoutes.js';
import applicationRoutes from './routes/applications.js';  // ← add this
import teamRoutes      from './routes/teamRoutes.js';  // ← add this

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin:      process.env.CORS_ORIGIN?.split(',') || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth',         authRoutes);
app.use('/api/dashboard',    dashboardRoutes);
app.use('/api/messages',     messageRoutes);
app.use('/api/services',     serviceRoutes);
app.use('/api/portfolio',    portfolioRoutes);
app.use('/api/contact',      contactRoutes);
app.use('/api/careers',      careerRoutes);
app.use('/api/applications', applicationRoutes); 
app.use('/api/team',         teamRoutes);  

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));
app.use((err, req, res, next) => res.status(500).json({ success: false, message: 'Internal server error.' }));

mongoose.connect(process.env.MONGODB_URI, {
  tls: true,
  tlsAllowInvalidCertificates: true,
  tlsAllowInvalidHostnames: true,
})
.then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
})
.catch((err) => {
  console.error('❌ MongoDB error:', err.message);
  process.exit(1);
});