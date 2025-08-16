export const migrations = [
  `CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    profileInfo JSONB,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS Communities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    createdBy INTEGER REFERENCES Users(id),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  // Add more table creation scripts for Posts, Comments, etc.
];