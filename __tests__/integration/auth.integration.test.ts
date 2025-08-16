import request from 'supertest';
import app from '../../app';

describe('Auth Integration Tests', () => {
  test('User registration and login flow', async () => {
    const userData = { username: 'integUser', email: 'integ@example.com', password: 'password123' };
    const registerRes = await request(app).post('/api/register').send(userData);
    expect(registerRes.statusCode).toBe(201);

    const loginRes = await request(app).post('/api/login').send({
      email: userData.email,
      password: userData.password
    });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body).toHaveProperty('token');
  });
});