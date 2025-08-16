/* Constants configuration */
export const APP_NAME = 'EnterpriseApp';
export const API_VERSION = 'v1';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
export const TOKEN_EXPIRY = '1h';
export const DEFAULT_LANGUAGE = 'en';
export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr'];
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCK_TIME = 2 * 60 * 60 * 1000; // 2 hours