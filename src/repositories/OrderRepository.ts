import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  // Custom methods for order repository can be added here
}
