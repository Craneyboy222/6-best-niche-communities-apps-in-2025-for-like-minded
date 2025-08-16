import express from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import communityRoutes from './communities';
import postRoutes from './posts';
import messageRoutes from './messages';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/communities', communityRoutes);
router.use('/posts', postRoutes);
router.use('/messages', messageRoutes);

export default router;