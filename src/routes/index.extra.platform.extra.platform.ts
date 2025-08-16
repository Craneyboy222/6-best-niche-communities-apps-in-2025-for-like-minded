import express from 'express';
import apiRouter from './api';

const router = express.Router();

// Health check route
router.get('/health', (_, res) => {
  res.status(200).send('API is healthy');
});

// Mount API routes
router.use('/api', apiRouter);

export default router;