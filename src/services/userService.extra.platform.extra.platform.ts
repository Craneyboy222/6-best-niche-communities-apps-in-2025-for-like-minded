import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { User } from '../models/user';
import { validationResult } from 'express-validator';
import logger from '../utils/logger';

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
});

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

export class UserService {
  static async register(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;

    try {
      const client = await pool.connect();
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await client.query(
        'INSERT INTO Users (username, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4) RETURNING id, username, email',
        [username, email, hashedPassword, new Date()]
      );

      client.release();

      const user: User = result.rows[0];
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      return res.status(201).json({ user, token });
    } catch (error) {
      logger.error('Error in user registration: ', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const client = await pool.connect();

      const result = await client.query(
        'SELECT id, username, passwordHash FROM Users WHERE email = $1',
        [email]
      );

      client.release();

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user: User = result.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      return res.status(200).json({ user: { id: user.id, username: user.username, email }, token });
    } catch (error) {
      logger.error('Error in user login: ', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  static authenticateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  }
}
