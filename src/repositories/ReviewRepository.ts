import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<any> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  // Custom methods for review repository can be added here
}
