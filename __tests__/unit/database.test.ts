import { db } from '../src/db';
import { UserService } from '../src/services/UserService';
import { CommunityService } from '../src/services/CommunityService';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  describe('User Service', () => {
    it('should hash password before saving user', async () => {
      const user = await UserService.register('testuser', 'test@example.com', 'password123');
      expect(user.passwordHash).not.toBe('password123');
    });

    it('should not allow duplicate email registration', async () => {
      await UserService.register('testuser1', 'duplicate@example.com', 'password123');
      await expect(UserService.register('testuser2', 'duplicate@example.com', 'password123')).rejects.toThrow();
    });
  });

  describe('Community Service', () => {
    it('should create a community successfully', async () => {
      const community = await CommunityService.createCommunity('testcommunity', 'A test community', 1);
      expect(community.name).toBe('testcommunity');
    });
  });
});