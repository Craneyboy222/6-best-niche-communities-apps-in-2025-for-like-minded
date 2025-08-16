import { db } from '../db';
import { Review } from '../models/Review';
import { Logger } from '../utils/logger';

export class ReviewService {
  static async addReview(productId: string, userId: string, rating: number, comment: string): Promise<Review> {
    try {
      const newReview = await db('Reviews').insert({ productId, userId, rating, comment }).returning('*');
      Logger.info('Review added successfully');
      return newReview;
    } catch (error) {
      Logger.error('Error adding review:', error);
      throw error;
    }
  }

  static async getReviewsByProductId(productId: string): Promise<Review[]> {
    try {
      const reviews = await db('Reviews').where({ productId });
      return reviews;
    } catch (error) {
      Logger.error('Error fetching reviews:', error);
      throw error;
    }
  }
}
