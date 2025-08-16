import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { verifyAdminToken } from '../middleware/auth';
import { logger } from '../middleware/logger';
import { AdminError, ValidationError } from '../errors';

const router = express.Router();
const pool = new Pool(); // Configure your PostgreSQL connection

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }
  if (err instanceof AdminError) {
    return res.status(403).json({ error: err.message });
  }
  logger.error(err.message);
  return res.status(500).json({ error: 'Internal Server Error' });
};

// Validate admin token middleware
router.use(verifyAdminToken);

// Route: GET /admin/users - List all users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rows: users } = await pool.query('SELECT id, username, email, profileInfo, createdAt FROM Users');
    res.json({ users });
  } catch (error) {
    next(error);
  }
});

// Route: DELETE /admin/users/:id - Delete a user
router.delete('/users/:id',
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { id } = req.params;
      await pool.query('DELETE FROM Users WHERE id = $1', [id]);
      res.status(204).send();
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        return next(new AdminError('Invalid token'));
      }
      next(error);
    }
  }
);

// Route: GET /admin/communities - List all communities
router.get('/communities', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rows: communities } = await pool.query('SELECT id, name, description, createdBy, createdAt FROM Communities');
    res.json({ communities });
  } catch (error) {
    next(error);
  }
});

// Route: DELETE /admin/communities/:id - Delete a community
router.delete('/communities/:id',
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      validationResult(req).throw();
      const { id } = req.params;
      await pool.query('DELETE FROM Communities WHERE id = $1', [id]);
      res.status(204).send();
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        return next(new AdminError('Invalid token'));
      }
      next(error);
    }
  }
);

router.use(errorHandler);

export default router;