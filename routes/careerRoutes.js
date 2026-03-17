import express from 'express';
import multer from 'multer';
import Career from '../models/Career.js';
import Application from '../models/Application.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// ─── Public Routes ────────────────────────────────────────────────

// GET /api/careers — fetch all job openings (public)
router.get('/', async (req, res) => {
  try {
    const { limit = 50, search = '', page = 1 } = req.query;
    const query = search
      ? { $or: [
          { title:      { $regex: search, $options: 'i' } },
          { department: { $regex: search, $options: 'i' } },
          { location:   { $regex: search, $options: 'i' } },
        ]}
      : {};
    const skip = (Number(page) - 1) * Number(limit);
    const [careers, total] = await Promise.all([
      Career.find(query).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Career.countDocuments(query),
    ]);
    res.json({ careers, total });
  } catch (err) {
    console.error('Careers fetch error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/careers/apply — submit application (public)
router.post('/apply', upload.single('resume'), async (req, res) => {
  const { name, email, phone, coverLetter, jobId, jobTitle, department } = req.body;

  if (!name || !email || !jobId) {
    return res.status(400).json({ message: 'Name, email and job are required.' });
  }

  try {
    await Application.create({
      name, email, phone, coverLetter,
      jobId, jobTitle, department,
      resumePath: req.file?.path || null,
      status: 'applied',
    });

    res.json({ message: 'Application submitted successfully!' });

  } catch (err) {
    console.error('Apply error:', err);
    res.status(500).json({ message: 'Failed to submit application.' });
  }
});

// ─── Admin Routes (protected) ─────────────────────────────────────

// POST /api/careers — create vacancy
router.post('/', authMiddleware, async (req, res) => {
  try {
    const career = await Career.create(req.body);
    res.status(201).json({ career });
  } catch (err) {
    console.error('Career create error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/careers/:id — update vacancy
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const career = await Career.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!career) return res.status(404).json({ message: 'Career not found' });
    res.json({ career });
  } catch (err) {
    console.error('Career update error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/careers/:id — delete vacancy
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Career.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error('Career delete error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;