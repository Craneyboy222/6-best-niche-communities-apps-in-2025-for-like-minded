import express from 'express';
import { sendMessage, getMessages } from '../controllers/messageController';

const router = express.Router();

// Send a message
router.post('/', async (req, res) => {
  await sendMessage(req, res);
});

// Get messages for a user
router.get('/:userId', async (req, res) => {
  await getMessages(req, res);
});

export default router;