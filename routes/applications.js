import express from 'express';
import Application from '../models/Application.js';

const router = express.Router();

// GET all applications
router.get('/', async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json({ applications });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH update status
router.patch('/:id/status', async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ application: app });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE application
router.delete('/:id', async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 