import { NextApiRequest, NextApiResponse } from 'next';
import { hash, compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../../lib/db';

const secret = process.env.JWT_SECRET || 'secret';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  switch (req.method) {
    case 'POST':
      if (req.url?.endsWith('/register')) {
        return handleRegister(req, res);
      } else if (req.url?.endsWith('/login')) {
        return handleLogin(req, res);
      }
      break;
    default:
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};

async function handleRegister(req: NextApiRequest, res: NextApiResponse) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const passwordHash = await hash(password, 10);
    const newUser = await db.user.create({
      data: { username, email, passwordHash }
    });
    const token = jwt.sign({ userId: newUser.id }, secret, { expiresIn: '1h' });
    res.status(201).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function handleLogin(req: NextApiRequest, res: NextApiResponse) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const user = await db.user.findUnique({ where: { email } });
    if (!user || !(await compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user.id }, secret, { expiresIn: '1h' });
    res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}