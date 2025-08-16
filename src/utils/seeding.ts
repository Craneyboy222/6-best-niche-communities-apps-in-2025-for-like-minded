import { query } from './database';
import { Logger } from './logger';

export const seedDatabase = async () => {
  try {
    Logger.info('Seeding database...');
    // Insert seed data here
    Logger.info('Database seeding completed!');
  } catch (err) {
    Logger.error('Seeding error', err);
    throw err;
  }
};