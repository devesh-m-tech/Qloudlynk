import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, service, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      company,
      service,
      message,
      status: 'new'
    });

    res.status(201).json({
      success: true,
      message: 'Saved',
      data: contact
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;