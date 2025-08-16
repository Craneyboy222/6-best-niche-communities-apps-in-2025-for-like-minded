import { getUserProfile, updateUserProfile } from '../services/user';

describe('User Service', () => {
  test('retrieves user profile', async () => {
    const userId = 1;
    const user = await getUserProfile(userId);
    expect(user).toHaveProperty('id', userId);
    expect(user).toHaveProperty('username');
  });

  test('updates user profile', async () => {
    const userId = 1;
    const updates = { profileInfo: 'Updated profile info' };
    const user = await updateUserProfile(userId, updates);
    expect(user.profileInfo).toBe(updates.profileInfo);
  });
});