import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import helmet from 'helmet';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import session from 'express-session';
import csurf from 'csurf';

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // Limit each IP to 100 requests per windowMs
});

// CORS configuration
const corsOptions = {
  origin: 'https://yourdomain.com',
  optionsSuccessStatus: 200
};

// Password hashing
const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Input validation and sanitization example
const validateRegistration = [
  body('email').isEmail().withMessage('Must be a valid email').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  body('username').notEmpty().trim().escape()
];

const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Security headers
const setSecurityHeaders = helmet();

// Session management
const sessionMiddleware = session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: process.env.NODE_ENV === 'production', maxAge: 60000 }
});

// CSRF protection
const csrfProtection = csurf();

// Audit logging
const auditLog = (req: Request, res: Response, next: NextFunction) => {
  console.log(
    `${new Date().toISOString()} - ${req.method} ${req.originalUrl} - User: ${req.user ? req.user.username : 'Guest'}`
  );
  next();
};

export {
  apiLimiter,
  corsOptions,
  hashPassword,
  validateRegistration,
  handleValidationErrors,
  setSecurityHeaders,
  sessionMiddleware,
  csrfProtection,
  auditLog
};