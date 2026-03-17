import express from 'express';
import Message   from '../models/Message.js';
import Service   from '../models/Service.js';
import Portfolio from '../models/Portfolio.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const [
      totalMessages,
      unreadMessages,
      repliedMessages,
      archivedMessages,
      totalServices,
      totalPortfolio,
    ] = await Promise.all([
      Message.countDocuments(),
      Message.countDocuments({ status: 'unread' }),
      Message.countDocuments({ status: 'replied' }),
      Message.countDocuments({ status: 'archived' }),
      Service.countDocuments(),
      Portfolio.countDocuments(),
    ]);

    res.json({
      success: true,
      stats: {
        totalMessages,
        unreadMessages,
        repliedMessages,
        archivedMessages,
        totalServices,
        totalPortfolio,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;