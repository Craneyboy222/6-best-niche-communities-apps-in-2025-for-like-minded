import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  // Custom methods for category repository can be added here
}
