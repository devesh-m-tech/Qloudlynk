import Service from '../models/Service.js';
import Portfolio from '../models/Portfolio.js';
import Contact from '../models/Contact.js';
import Settings from '../models/Settings.js';

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalServices = await Service.countDocuments({ isActive: true });
    const totalPortfolios = await Portfolio.countDocuments({ isActive: true });
    const totalMessages = await Contact.countDocuments();
    const newMessages = await Contact.countDocuments({ status: 'new' });

    // Get latest messages
    const latestMessages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);

    // Message statistics by status
    const messageStats = {
      new: await Contact.countDocuments({ status: 'new' }),
      viewed: await Contact.countDocuments({ status: 'viewed' }),
      replied: await Contact.countDocuments({ status: 'replied' }),
      archived: await Contact.countDocuments({ status: 'archived' }),
    };

    res.status(200).json({
      success: true,
      data: {
        totalServices,
        totalPortfolios,
        totalMessages,
        newMessages,
        messageStats,
        latestMessages,
      },
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics',
      error: error.message,
    });
  }
};

// Get analytics
export const getAnalytics = async (req, res) => {
  try {
    const { range = '30' } = req.query;
    const days = parseInt(range);

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Messages in date range
    const messagesInRange = await Contact.find({
      createdAt: { $gte: startDate },
    }).sort({ createdAt: 1 });

    // Group by date
    const messagesByDate = {};
    messagesInRange.forEach((msg) => {
      const date = msg.createdAt.toISOString().split('T')[0];
      messagesByDate[date] = (messagesByDate[date] || 0) + 1;
    });

    // Get services added in range
    const newServices = await Service.countDocuments({
      createdAt: { $gte: startDate },
    });

    // Get portfolios added in range
    const newPortfolios = await Portfolio.countDocuments({
      createdAt: { $gte: startDate },
    });

    res.status(200).json({
      success: true,
      data: {
        range: `${days} days`,
        messagesByDate,
        newServices,
        newPortfolios,
        totalMessagesInRange: messagesInRange.length,
      },
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics',
      error: error.message,
    });
  }
};
