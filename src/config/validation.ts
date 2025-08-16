/* Validation rules */
import { body, param } from 'express-validator';

export const registerValidation = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const loginValidation = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const postIdValidation = [
  param('id').isUUID()
];