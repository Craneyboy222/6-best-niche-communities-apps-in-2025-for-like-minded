import { Pool } from 'pg';
import ConnectionPoolService from '../services/ConnectionPoolService';

const connectionPoolService = new ConnectionPoolService();
const pool = connectionPoolService.getPool();

pool.on('error', (error) => {
  console.error('Unexpected error on idle client', error);
  process.exit(-1);
});

export default pool;