import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Community, User, Post, Comment, Vote, Message, Notification } from '../models';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { logError } from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Utility function for validating request
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Registration service
export const registerUser = async (req: Request, res: Response) => {
  try {
    validateRequest(req, res, () => {});
    const { username, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ id: uuidv4(), username, email, passwordHash, createdAt: new Date() });
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    logError('registerUser', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Login service
export const loginUser = async (req: Request, res: Response) => {
  try {
    validateRequest(req, res, () => {});
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    logError('loginUser', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware for authentication
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token required' });
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Community creation service
export const createCommunity = async (req: Request, res: Response) => {
  try {
    validateRequest(req, res, () => {});
    const { name, description } = req.body;
    const community = await Community.create({ id: uuidv4(), name, description, createdBy: req.user.id, createdAt: new Date() });
    res.status(201).json({ message: 'Community created successfully', community });
  } catch (error) {
    logError('createCommunity', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Error handling utility
process.on('unhandledRejection', (reason, promise) => {
  logError('Unhandled Rejection', reason);
});

process.on('uncaughtException', (error) => {
  logError('Uncaught Exception', error);
});
