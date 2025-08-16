import { Pool } from 'pg';
import { migrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async runMigrations() {
    for (const migration of migrations) {
      try {
        await this.pool.query(migration);
        console.log('Migration executed successfully');
      } catch (error) {
        console.error('Error executing migration:', error);
        throw new Error('MigrationError');
      }
    }
  }
}

export default MigrationService;