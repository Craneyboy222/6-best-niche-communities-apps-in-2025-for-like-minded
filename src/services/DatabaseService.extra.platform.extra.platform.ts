import { Pool } from 'pg';
import { validateData } from '../lib/validation';
import { User, Community, Post, Comment, Vote, Message, Notification } from '../models';

class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async registerUser(userData: User) {
    validateData(userData, 'User');
    const { username, email, passwordHash, profileInfo } = userData;

    try {
      const result = await this.pool.query(
        'INSERT INTO Users (username, email, passwordHash, profileInfo, createdAt) VALUES ($1, $2, $3, $4, NOW()) RETURNING id',
        [username, email, passwordHash, profileInfo]
      );
      return result.rows[0].id;
    } catch (error) {
      console.error('Error registering user:', error);
      throw new Error('DatabaseError');
    }
  }

  async authenticateUser(email: string, passwordHash: string) {
    try {
      const result = await this.pool.query(
        'SELECT id FROM Users WHERE email = $1 AND passwordHash = $2',
        [email, passwordHash]
      );
      return result.rows.length > 0 ? result.rows[0].id : null;
    } catch (error) {
      console.error('Error authenticating user:', error);
      throw new Error('DatabaseError');
    }
  }

  // Add more methods for community management, posts, comments, voting, etc.
}

export default DatabaseService;