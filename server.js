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
import applicationRoutes from './routes/applications.js';
import teamRoutes      from './routes/teamRoutes.js';

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

/* ================== ✅ UPDATED CORS FIX ================== */
const allowedOrigins = [
  "http://localhost:5173",
  "https://qloudlynk.onrender.com"
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("CORS not allowed"), false);
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
/* ======================================================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================== ✅ ROOT ROUTE ADDED ================== */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});
/* ======================================================= */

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
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err.message);
  res.status(500).json({ success: false, message: err.message || 'Internal server error.' });
});

/* ================== DB CONNECTION ================== */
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