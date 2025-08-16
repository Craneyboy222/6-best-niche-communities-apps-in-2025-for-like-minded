import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export const query = async (text: string, params?: any[]): Promise<any> => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    Logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    Logger.error('query error', { text, err });
    throw err;
  }
};

export const closePool = async () => {
  await pool.end();
};