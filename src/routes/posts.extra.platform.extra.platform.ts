import express from 'express';
import { createPost, getPost, commentOnPost, voteOnPost } from '../controllers/postController';

const router = express.Router();

// Create a post
router.post('/:communityId/posts', async (req, res) => {
  await createPost(req, res);
});

// Get a specific post
router.get('/:id', async (req, res) => {
  await getPost(req, res);
});

// Comment on a post
router.post('/:id/comments', async (req, res) => {
  await commentOnPost(req, res);
});

// Vote on a post
router.post('/:id/vote', async (req, res) => {
  await voteOnPost(req, res);
});

export default router;