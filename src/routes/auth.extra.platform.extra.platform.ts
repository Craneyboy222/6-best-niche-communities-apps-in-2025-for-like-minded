import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { logger } from '../middleware/logger';

const router = express.Router();
const pool = new Pool();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// User registration
router.post(
  '/register',
  [
    body('username').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    try {
      const client = await pool.connect();
      const existingUser = await client.query('SELECT * FROM Users WHERE email = $1', [email]);

      if (existingUser.rows.length > 0) {
        return res.status(400).json({ error: 'Email already in use' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const createdAt = new Date();

      await client.query(
        'INSERT INTO Users (username, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4)',
        [username, email, passwordHash, createdAt]
      );

      client.release();

      return res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
      logger.error('Error registering user', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// User login
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').isString()
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const client = await pool.connect();
      const userResult = await client.query('SELECT * FROM Users WHERE email = $1', [email]);

      if (userResult.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = userResult.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.passwordhash);

      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      client.release();

      return res.status(200).json({ token });
    } catch (err) {
      logger.error('Error logging in user', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
