import request from 'supertest';
import app from '../../app';

describe('User Integration Tests', () => {
  test('Fetch user profile', async () => {
    const userId = 1;
    const res = await request(app).get(`/api/users/${userId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', userId);
  });
});