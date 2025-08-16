import { registerUser, loginUser } from '../services/auth';
import { hashPassword, verifyPassword } from '../utils/password';

describe('Authentication Service', () => {
  test('registers a new user', async () => {
    const userData = { username: 'testuser', email: 'test@example.com', password: 'password123' };
    const user = await registerUser(userData);
    expect(user).toHaveProperty('id');
    expect(user.username).toBe(userData.username);
    expect(user.email).toBe(userData.email);
  });

  test('logs in an existing user', async () => {
    const userData = { email: 'test@example.com', password: 'password123' };
    const token = await loginUser(userData);
    expect(token).toBeDefined();
  });

  test('hashes passwords correctly', () => {
    const password = 'password123';
    const hash = hashPassword(password);
    expect(verifyPassword(password, hash)).toBe(true);
  });
});