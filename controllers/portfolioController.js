import Portfolio from '../models/Portfolio.js';
import { validatePortfolio } from '../utils/validation.js';

// Get all portfolio projects with pagination
export const getAllPortfolios = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category, isActive } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { projectTitle: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (category) {
      query.category = category;
    }
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const portfolios = await Portfolio.find(query)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Portfolio.countDocuments(query);

    res.status(200).json({
      success: true,
      data: portfolios,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit)),
        page: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    console.error('Get portfolios error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch portfolios',
      error: error.message,
    });
  }
};

// Get single portfolio
export const getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    res.status(200).json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch portfolio',
      error: error.message,
    });
  }
};

// Create portfolio
export const createPortfolio = async (req, res) => {
  try {
    const { error, value } = validatePortfolio(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map((err) => err.message),
      });
    }

    const portfolio = new Portfolio(value);
    await portfolio.save();

    res.status(201).json({
      success: true,
      message: 'Portfolio created successfully',
      data: portfolio,
    });
  } catch (error) {
    console.error('Create portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create portfolio',
      error: error.message,
    });
  }
};

// Update portfolio
export const updatePortfolio = async (req, res) => {
  try {
    const { error, value } = validatePortfolio(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map((err) => err.message),
      });
    }

    const portfolio = await Portfolio.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true,
    });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio updated successfully',
      data: portfolio,
    });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update portfolio',
      error: error.message,
    });
  }
};

// Delete portfolio
export const deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndDelete(req.params.id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio deleted successfully',
      data: portfolio,
    });
  } catch (error) {
    console.error('Delete portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete portfolio',
      error: error.message,
    });
  }
};

// Bulk delete portfolios
export const bulkDeletePortfolios = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid IDs provided',
      });
    }

    const result = await Portfolio.deleteMany({ _id: { $in: ids } });

    res.status(200).json({
      success: true,
      message: 'Portfolios deleted successfully',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('Bulk delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete portfolios',
      error: error.message,
    });
  }
};
