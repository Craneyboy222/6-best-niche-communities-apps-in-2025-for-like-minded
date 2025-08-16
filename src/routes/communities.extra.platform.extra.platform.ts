import express from 'express';
import { getCommunities, createCommunity, getCommunity } from '../controllers/communityController';

const router = express.Router();

// Get all communities
router.get('/', async (req, res) => {
  await getCommunities(req, res);
});

// Create a new community
router.post('/', async (req, res) => {
  await createCommunity(req, res);
});

// Get a specific community by ID
router.get('/:id', async (req, res) => {
  await getCommunity(req, res);
});

export default router;