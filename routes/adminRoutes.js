import express from 'express';
import {
  adminLogin,
  getAdminProfile,
  adminLogout,
} from '../controllers/adminController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/login', adminLogin);
router.post('/logout', adminLogout);

// Protected routes
router.get('/profile', authMiddleware, getAdminProfile);

export default router;
