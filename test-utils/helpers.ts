import { db } from '../src/db';

export async function clearDatabase() {
  await db.query('TRUNCATE TABLE users, communities, posts, comments, votes, messages, notifications RESTART IDENTITY CASCADE');
}

export async function seedDatabase() {
  await db.query('INSERT INTO users (username, email, passwordHash, profileInfo, createdAt) VALUES ($1, $2, $3, $4, NOW())', ['admin', 'admin@example.com', 'hashedpassword', '{}']);
}