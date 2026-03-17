import Contact from '../models/Contact.js';
import { sendEmail } from '../config/email.js';
import { validateContact } from '../utils/validators.js';

// Create a new contact submission
export const createContact = async (req, res) => {
  try {
    // Validate input
    const { error, value } = validateContact(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    // Create new contact
    const contact = new Contact({
      ...value,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    await contact.save();

    // Send confirmation email to user
    try {
      await sendEmail(
        contact.email,
        'We received your message! 🎉',
        `<h2>Hi ${contact.name},</h2>
        <p>Thank you for reaching out to QloudLynk!</p>
        <p>We've received your message and will get back to you within one business day.</p>
        <p><strong>Message:</strong> ${contact.message}</p>
        <p>Best regards,<br/>QloudLynk Team</p>`
      );

      // Send notification to admin
      await sendEmail(
        process.env.ADMIN_EMAIL,
        `New Contact Form Submission from ${contact.name}`,
        `<h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        <p><strong>Company:</strong> ${contact.company || 'N/A'}</p>
        <p><strong>Phone:</strong> ${contact.phone || 'N/A'}</p>
        <p><strong>Service:</strong> ${contact.service || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${contact.message}</p>`
      );
    } catch (emailErr) {
      console.warn('Email sending failed, but contact was saved:', emailErr);
    }

    res.status(201).json({
      success: true,
      message: 'Contact submitted successfully',
      data: contact,
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit contact form',
      error: error.message,
    });
  }
};

// Get all contacts (admin only)
export const getAllContacts = async (req, res) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;
    const query = status ? { status } : {};

    const contacts = await Contact.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      data: contacts,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts',
      error: error.message,
    });
  }
};

// Get contact by ID
export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    // Mark as viewed
    contact.status = 'viewed';
    await contact.save();

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact',
      error: error.message,
    });
  }
};

// Update contact status
export const updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update contact',
      error: error.message,
    });
  }
};

// Delete contact
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact',
      error: error.message,
    });
  }
};
