import { db } from '../db';
import { Notification } from '../models/Notification';
import { Logger } from '../utils/logger';
import firebaseAdmin from 'firebase-admin';

firebaseAdmin.initializeApp({
  credential: firebaseAdmin.credential.applicationDefault(),
});

export class NotificationService {
  static async sendNotification(userId: string, type: string, content: string): Promise<Notification> {
    try {
      const newNotification = await db('Notifications').insert({ userId, type, content }).returning('*');
      // Send real-time notification using Firebase Cloud Messaging
      const userToken = await db('UserTokens').where({ userId }).select('token').first();
      if (userToken) {
        await firebaseAdmin.messaging().send({
          token: userToken.token,
          notification: {
            title: type,
            body: content,
          },
        });
      }
      Logger.info('Notification sent successfully');
      return newNotification;
    } catch (error) {
      Logger.error('Error sending notification:', error);
      throw error;
    }
  }
}
