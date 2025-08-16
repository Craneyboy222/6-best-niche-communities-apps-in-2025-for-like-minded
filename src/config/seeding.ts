/* Seeding configuration */
import pool from './database';

const seedDatabase = async () => {
  await pool.query(`
    INSERT INTO users (username, email, passwordHash, profileInfo, createdAt)
    VALUES ('admin', 'admin@example.com', 'hashedpassword', '{}', NOW())
  `);
  console.log('Database seeded');
};

seedDatabase().catch(err => console.error('Seeding error:', err));