import express from 'express';
import Portfolio from '../models/Portfolio.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const filter = search ? { title: { $regex: search, $options: 'i' } } : {};
    const total     = await Portfolio.countDocuments(filter);
    const portfolio = await Portfolio.find(filter).sort({ createdAt: -1 }).skip((page-1)*limit).limit(Number(limit));
    res.json({ success: true, portfolio, total });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await Portfolio.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, portfolio: item });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const item = await Portfolio.create(req.body);
    res.status(201).json({ success: true, portfolio: item });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, portfolio: item });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Portfolio.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted.' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

export default router;