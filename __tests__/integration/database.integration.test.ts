import { db } from '../src/db';
import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  describe('User Registration', () => {
    it('should register a new user and authenticate', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({ username: 'testuser', email: 'testuser@example.com', password: 'password123' });
      expect(response.status).toBe(201);

      const loginResponse = await request(app)
        .post('/api/login')
        .send({ email: 'testuser@example.com', password: 'password123' });
      expect(loginResponse.status).toBe(200);
    });
  });

  describe('Community Management', () => {
    it('should create and retrieve a community', async () => {
      const createResponse = await request(app)
        .post('/api/communities')
        .send({ name: 'NewCommunity', description: 'A description', createdBy: 1 });
      expect(createResponse.status).toBe(201);

      const getResponse = await request(app)
        .get('/api/communities/1');
      expect(getResponse.status).toBe(200);
      expect(getResponse.body.name).toBe('NewCommunity');
    });
  });
});