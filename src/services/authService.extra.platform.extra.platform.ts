import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Logger } from '../utils/logger';
import { validateRegisterInput, validateLoginInput } from '../validation/authValidation';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRATION = '1h';

interface AuthService {
  register(req: Request, res: Response, next: NextFunction): Promise<void>;
  login(req: Request, res: Response, next: NextFunction): Promise<void>;
  authenticate(req: Request, res: Response, next: NextFunction): void;
}

export const authService: AuthService = {
  async register(req, res, next) {
    try {
      const { errors, isValid } = validateRegisterInput(req.body);
      if (!isValid) {
        return res.status(400).json(errors);
      }

      const { username, email, password } = req.body;
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ email: 'Email already exists' });
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const newUser = await User.create({
        username,
        email,
        passwordHash,
        createdAt: new Date()
      });

      const payload = { id: newUser.id, username: newUser.username };
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

      return res.status(201).json({ token });
    } catch (error) {
      Logger.error('Error during registration:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  async login(req, res, next) {
    try {
      const { errors, isValid } = validateLoginInput(req.body);
      if (!isValid) {
        return res.status(400).json(errors);
      }

      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ email: 'User not found' });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(400).json({ password: 'Incorrect password' });
      }

      const payload = { id: user.id, username: user.username };
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

      return res.json({ token });
    } catch (error) {
      Logger.error('Error during login:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  authenticate(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ error: 'Failed to authenticate token' });
      }
      req.user = decoded;
      next();
    });
  }
};
