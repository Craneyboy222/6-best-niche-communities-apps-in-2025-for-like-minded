import { query } from './database';
import { Logger } from './logger';

export const runMigrations = async () => {
  try {
    Logger.info('Running migrations...');
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      run_on TIMESTAMP NOT NULL DEFAULT NOW()
    );`);
    // Add migrations here
    Logger.info('Migrations completed!');
  } catch (err) {
    Logger.error('Migration error', err);
    throw err;
  }
};