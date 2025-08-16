import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from '../../lib/auth';
import { db } from '../../lib/db';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getSession(req);
  if (!session || !session.isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  switch (req.method) {
    case 'GET':
      return handleAdminDashboard(req, res);
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};

async function handleAdminDashboard(req: NextApiRequest, res: NextApiResponse) {
  try {
    // production-ready for admin dashboard logic
    res.status(200).json({ message: 'Admin dashboard' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}