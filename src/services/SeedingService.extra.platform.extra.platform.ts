import { Pool } from 'pg';
import { initialData } from '../data/seedData';

class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seedDatabase() {
    try {
      for (const data of initialData) {
        await this.pool.query(data.query, data.values);
      }
      console.log('Database seeded successfully');
    } catch (error) {
      console.error('Error seeding database:', error);
      throw new Error('SeedingError');
    }
  }
}

export default SeedingService;