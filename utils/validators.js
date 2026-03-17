import Joi from 'joi';

export const validateContact = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().min(2).max(100).trim(),
    email: Joi.string().required().email(),
    company: Joi.string().optional().max(100).allow(''),
    phone: Joi.string().optional().max(20).allow(''),
    service: Joi.string()
      .optional()
      .valid(
        'software-dev',
        'web-app-dev',
        'mobile-dev',
        'digital-marketing',
        'ui-ux-design',
        'cloud-solutions',
        ''
      ),
    message: Joi.string().required().min(10).max(5000),
  });

  return schema.validate(data, { abortEarly: false });
};

export const validateService = (data) => {
  const schema = Joi.object({
    id: Joi.string().required(),
    emoji: Joi.string().optional(),
    title: Joi.string().required(),
    tagline: Joi.string().optional(),
    description: Joi.string().required(),
    features: Joi.array().items(Joi.string()).optional(),
    icon: Joi.string().optional(),
    price: Joi.number().optional(),
    duration: Joi.string().optional(),
    isActive: Joi.boolean().optional().default(true),
  });

  return schema.validate(data);
};

export const validatePortfolio = (data) => {
  const schema = Joi.object({
    id: Joi.string().required(),
    title: Joi.string().required(),
    category: Joi.string()
      .required()
      .valid(
        'Web Application',
        'Mobile App',
        'E-Commerce',
        'Cloud Infrastructure',
        'UI/UX Design',
        'Digital Marketing'
      ),
    description: Joi.string().optional(),
    longDescription: Joi.string().optional(),
    techStack: Joi.array().items(Joi.string()).optional(),
    outcome: Joi.string().optional(),
    year: Joi.number().optional(),
    featured: Joi.boolean().optional().default(false),
    images: Joi.array().items(Joi.string()).optional(),
    link: Joi.string().optional().uri(),
    clientName: Joi.string().optional(),
    metrics: Joi.object().optional(),
    isActive: Joi.boolean().optional().default(true),
  });

  return schema.validate(data);
};

export const validateCareer = (data) => {
  const schema = Joi.object({
    id: Joi.string().required(),
    title: Joi.string().required(),
    department: Joi.string().optional(),
    location: Joi.string().optional(),
    type: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Internship').optional(),
    salary: Joi.string().optional(),
    description: Joi.string().optional(),
    longDescription: Joi.string().optional(),
    requirements: Joi.array().items(Joi.string()).optional(),
    responsibilities: Joi.array().items(Joi.string()).optional(),
    benefits: Joi.array().items(Joi.string()).optional(),
    tag: Joi.string().optional().allow(null),
    tagColor: Joi.string().optional().allow(null),
    isActive: Joi.boolean().optional().default(true),
  });

  return schema.validate(data);
};
