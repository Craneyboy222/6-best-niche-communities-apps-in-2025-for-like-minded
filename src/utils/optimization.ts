import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 2000,
  idleTimeoutMillis: 10000
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

export const optimizeIndexes = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_posts_community ON Posts(communityId);');
  await query('CREATE INDEX IF NOT EXISTS idx_comments_post ON Comments(postId);');
  await query('CREATE INDEX IF NOT EXISTS idx_votes_post ON Votes(postId);');
};

export default pool;