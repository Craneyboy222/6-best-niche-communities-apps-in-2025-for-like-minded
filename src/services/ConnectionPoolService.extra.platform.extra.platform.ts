import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: 'your_user',
      host: 'your_host',
      database: 'your_database',
      password: 'your_password',
      port: 5432,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  getPool() {
    return this.pool;
  }
}

export default ConnectionPoolService;