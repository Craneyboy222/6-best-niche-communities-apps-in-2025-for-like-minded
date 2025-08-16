import { Event } from '../models';

class AnalyticsService {
  static async trackEvent(userId: number, eventType: string, metadata: object): Promise<void> {
    await Event.create({ userId, eventType, metadata });
  }

  static async getUserMetrics(userId: number): Promise<any> {
    const events = await Event.findAll({ where: { userId } });
    return events;
  }
}

export default AnalyticsService;