import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE email = $1', [email]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Error finding user by email: ${error.message}`);
    }
  }

  async updateProfileInfo(userId: number, profileInfo: any): Promise<void> {
    try {
      await this.pool.query('UPDATE users SET profile_info = $1 WHERE id = $2', [profileInfo, userId]);
    } catch (error) {
      throw new Error(`Error updating user profile info: ${error.message}`);
    }
  }
}
