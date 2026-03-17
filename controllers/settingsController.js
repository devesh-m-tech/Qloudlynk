import Settings from '../models/Settings.js';
import { validateSettings } from '../utils/validation.js';

// Get settings
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.getSettings();

    res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch settings',
      error: error.message,
    });
  }
};

// Update settings
export const updateSettings = async (req, res) => {
  try {
    const { error, value } = validateSettings(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map((err) => err.message),
      });
    }

    let settings = await Settings.findOne({});

    if (!settings) {
      settings = new Settings(value);
    } else {
      Object.assign(settings, value);
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: settings,
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update settings',
      error: error.message,
    });
  }
};

// Get public settings (for frontend)
export const getPublicSettings = async (req, res) => {
  try {
    const settings = await Settings.getSettings();

    const publicSettings = {
      companyName: settings.companyName,
      companyEmail: settings.companyEmail,
      contactPhone: settings.contactPhone,
      address: settings.address,
      city: settings.city,
      country: settings.country,
      websiteDescription: settings.websiteDescription,
      footerText: settings.footerText,
      socialLinks: settings.socialLinks,
      logo: settings.logo,
      favicon: settings.favicon,
    };

    res.status(200).json({
      success: true,
      data: publicSettings,
    });
  } catch (error) {
    console.error('Get public settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch settings',
      error: error.message,
    });
  }
};
