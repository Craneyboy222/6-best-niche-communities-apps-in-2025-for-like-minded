/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb';
export const AWS_BUCKET = process.env.AWS_BUCKET || 'my-app-bucket';
export const AWS_REGION = process.env.AWS_REGION || 'us-west-2';