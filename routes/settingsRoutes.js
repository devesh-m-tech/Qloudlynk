import express from 'express';
import {
  getSettings,
  updateSettings,
  getPublicSettings,
} from '../controllers/settingsController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/public', getPublicSettings);

// Protected routes (admin only)
router.get('/', authMiddleware, getSettings);
router.put('/', authMiddleware, updateSettings);

export default router;
