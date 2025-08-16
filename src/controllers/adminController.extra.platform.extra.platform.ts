import { Request, Response } from 'express';
import { logger } from '../utils/logger';
import { getAllUsers, getAllCommunities } from '../services/adminService';

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCommunities = async (req: Request, res: Response) => {
  try {
    const communities = await getAllCommunities();
    res.json(communities);
  } catch (error) {
    logger.error('Error fetching communities:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};