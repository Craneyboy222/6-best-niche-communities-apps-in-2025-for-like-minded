import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  test('GET /api/communities returns communities', async () => {
    const res = await request(app).get('/api/communities');
    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  test('POST /api/register creates a new user', async () => {
    const res = await request(app).post('/api/register').send({
      username: 'newuser',
      email: 'newuser@example.com',
      password: 'password123'
    });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});