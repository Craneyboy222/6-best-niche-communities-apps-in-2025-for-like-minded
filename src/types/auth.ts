/**
 * @file Authentication types
 */

/**
 * Represents the data required for user registration.
 */
export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

/**
 * Represents the data required for user login.
 */
export interface LoginData {
  email: string;
  password: string;
}

/**
 * Represents the authentication token.
 */
export interface AuthToken {
  token: string;
  expiresAt: Date;
}