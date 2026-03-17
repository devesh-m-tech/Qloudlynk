import Joi from 'joi';

// Admin Login Validation
export const validateAdminLogin = (data) => {
  const schema = Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'Password must be at least 6 characters',
        'any.required': 'Password is required',
      }),
  });

  return schema.validate(data);
};

// Service Validation
export const validateService = (data) => {
  const schema = Joi.object({
    title: Joi.string()
      .max(100)
      .required()
      .messages({
        'any.required': 'Title is required',
        'string.max': 'Title cannot exceed 100 characters',
      }),
    description: Joi.string()
      .max(1000)
      .required()
      .messages({
        'any.required': 'Description is required',
        'string.max': 'Description cannot exceed 1000 characters',
      }),
    icon: Joi.string()
      .required()
      .messages({
        'any.required': 'Icon is required',
      }),
    image: Joi.string().allow(''),
    order: Joi.number().default(0),
    isActive: Joi.boolean().default(true),
  });

  return schema.validate(data);
};

// Portfolio Validation
export const validatePortfolio = (data) => {
  const schema = Joi.object({
    projectTitle: Joi.string()
      .max(150)
      .required()
      .messages({
        'any.required': 'Project title is required',
        'string.max': 'Title cannot exceed 150 characters',
      }),
    description: Joi.string()
      .max(2000)
      .required()
      .messages({
        'any.required': 'Description is required',
        'string.max': 'Description cannot exceed 2000 characters',
      }),
    technologies: Joi.array()
      .items(Joi.string())
      .min(1)
      .required()
      .messages({
        'array.min': 'At least one technology is required',
        'any.required': 'Technologies are required',
      }),
    projectImage: Joi.string().allow(''),
    projectURL: Joi.string()
      .uri()
      .allow('')
      .messages({
        'string.uri': 'Please provide a valid URL',
      }),
    category: Joi.string()
      .valid('web', 'mobile', 'desktop', 'other')
      .default('web'),
    order: Joi.number().default(0),
    isActive: Joi.boolean().default(true),
  });

  return schema.validate(data);
};

// Settings Validation
export const validateSettings = (data) => {
  const schema = Joi.object({
    companyName: Joi.string()
      .required()
      .messages({
        'any.required': 'Company name is required',
      }),
    companyEmail: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Company email is required',
      }),
    contactPhone: Joi.string()
      .pattern(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)
      .required()
      .messages({
        'string.pattern.base': 'Please provide a valid phone number',
        'any.required': 'Contact phone is required',
      }),
    address: Joi.string()
      .required()
      .messages({
        'any.required': 'Address is required',
      }),
    city: Joi.string().allow(''),
    country: Joi.string().allow(''),
    zipCode: Joi.string().allow(''),
    websiteDescription: Joi.string()
      .max(500)
      .messages({
        'string.max': 'Description cannot exceed 500 characters',
      }),
    footerText: Joi.string()
      .max(300)
      .messages({
        'string.max': 'Footer text cannot exceed 300 characters',
      }),
    socialLinks: Joi.object({
      facebook: Joi.string().allow(''),
      twitter: Joi.string().allow(''),
      linkedin: Joi.string().allow(''),
      instagram: Joi.string().allow(''),
      github: Joi.string().allow(''),
    }),
    logo: Joi.string().allow(''),
    favicon: Joi.string().allow(''),
  });

  return schema.validate(data);
};

// Contact Validation
export const validateContact = (data) => {
  const schema = Joi.object({
    name: Joi.string()
      .min(2)
      .required()
      .messages({
        'string.min': 'Name must be at least 2 characters',
        'any.required': 'Name is required',
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
    phone: Joi.string()
      .pattern(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)
      .required()
      .messages({
        'string.pattern.base': 'Please provide a valid phone number',
        'any.required': 'Phone is required',
      }),
    message: Joi.string()
      .min(10)
      .required()
      .messages({
        'string.min': 'Message must be at least 10 characters',
        'any.required': 'Message is required',
      }),
    company: Joi.string().allow(''),
    service: Joi.string().allow(''),
  });

  return schema.validate(data);
};
