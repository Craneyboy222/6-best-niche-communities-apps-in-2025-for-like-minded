import { Pool } from 'pg';
import { logError } from './logger';

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.on('error', (err) => {
  logError('Unexpected error on idle client', err);
  process.exit(-1);
});

export function query(text: string, params?: any[]) {
  return pool.query(text, params);
}