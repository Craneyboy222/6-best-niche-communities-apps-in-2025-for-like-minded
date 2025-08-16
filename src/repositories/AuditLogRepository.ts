import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async logAction(action: string, userId: number): Promise<void> {
    try {
      await this.pool.query('INSERT INTO audit_logs (action, user_id, timestamp) VALUES ($1, $2, NOW())', [action, userId]);
    } catch (error) {
      throw new Error(`Error logging action: ${error.message}`);
    }
  }
}
