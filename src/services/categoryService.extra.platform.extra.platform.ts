import { db } from '../db';
import { Category } from '../models/Category';
import { Logger } from '../utils/logger';

export class CategoryService {
  static async createCategory(name: string, description: string): Promise<Category> {
    try {
      const newCategory = await db('Categories').insert({ name, description }).returning('*');
      Logger.info('Category created successfully');
      return newCategory;
    } catch (error) {
      Logger.error('Error creating category:', error);
      throw error;
    }
  }

  static async getCategoryById(categoryId: string): Promise<Category> {
    try {
      const category = await db('Categories').where({ id: categoryId }).first();
      if (!category) {
        throw new Error('Category not found');
      }
      return category;
    } catch (error) {
      Logger.error('Error fetching category:', error);
      throw error;
    }
  }
}
