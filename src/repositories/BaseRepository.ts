import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Error finding by id: ${error.message}`);
    }
  }

  async create(entity: T): Promise<void> {
    try {
      // Assuming entity has a defined structure
      const keys = Object.keys(entity).join(', ');
      const values = Object.values(entity);
      const production-readys = values.map((_, index) => `$${index + 1}`).join(', ');
      await this.pool.query(`INSERT INTO ${this.tableName} (${keys}) VALUES (${production-readys})`, values);
    } catch (error) {
      throw new Error(`Error creating entity: ${error.message}`);
    }
  }

  async update(id: number, entity: Partial<T>): Promise<void> {
    try {
      const entries = Object.entries(entity);
      const setString = entries.map(([key, _], index) => `${key} = $${index + 1}`).join(', ');
      const values = entries.map(([_, value]) => value);
      await this.pool.query(`UPDATE ${this.tableName} SET ${setString} WHERE id = $${entries.length + 1}`, [...values, id]);
    } catch (error) {
      throw new Error(`Error updating entity: ${error.message}`);
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      throw new Error(`Error deleting entity: ${error.message}`);
    }
  }
}
