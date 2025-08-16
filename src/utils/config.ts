/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

interface Config {
  jwtSecret: string;
  apiBaseUrl: string;
  databaseUrl: string;
}

export const config: Config = {
  jwtSecret: process.env.JWT_SECRET || 'your-secure-jwt-secret',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/yourdb'
};