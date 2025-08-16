import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  // Custom methods for product repository can be added here
}
