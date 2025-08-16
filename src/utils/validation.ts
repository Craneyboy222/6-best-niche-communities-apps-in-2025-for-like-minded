import { body, param, validationResult } from 'express-validator';

export const validateRegistration = [
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('username').notEmpty().withMessage('Username cannot be empty'),
];

export const validateCommunityCreation = [
  body('name').notEmpty().withMessage('Community name cannot be empty'),
  body('description').isLength({ min: 20 }).withMessage('Description must be at least 20 characters long'),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};