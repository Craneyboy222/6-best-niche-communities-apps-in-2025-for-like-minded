/* Migration configuration */
import { migrate } from 'node-pg-migrate';

migrate({
  databaseUrl: process.env.DATABASE_URL,
  dir: 'migrations',
  direction: 'up',
  migrationsTable: 'pgmigrations',
  count: Infinity
});