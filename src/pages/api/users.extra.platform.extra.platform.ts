import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from '../../lib/auth';
import { db } from '../../lib/db';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getSession(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      return handleGetUser(req, res, session.userId);
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};

async function handleGetUser(req: NextApiRequest, res: NextApiResponse, userId: number) {
  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { id, username, email, profileInfo, createdAt }
    });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}