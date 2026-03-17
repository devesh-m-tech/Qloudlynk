import express from 'express';
import Service from '../models/Service.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const filter = search ? { title: { $regex: search, $options: 'i' } } : {};
    const total    = await Service.countDocuments(filter);
    const services = await Service.find(filter).sort({ order: 1 }).skip((page-1)*limit).limit(Number(limit));
    res.json({ success: true, services, total });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, service });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, service });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, service });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted.' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

export default router;