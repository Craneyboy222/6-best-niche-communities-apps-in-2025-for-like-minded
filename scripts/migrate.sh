#!/bin/bash

# Database migration script

# Apply database migrations
echo "Applying database migrations..."

cat <<EOF | psql -h $DB_HOST -U $DB_USER -d your-database-name
BEGIN;

-- Create Users table
CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    profileInfo JSONB,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Communities table
CREATE TABLE IF NOT EXISTS Communities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    createdBy INTEGER REFERENCES Users(id),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Posts table
CREATE TABLE IF NOT EXISTS Posts (
    id SERIAL PRIMARY KEY,
    communityId INTEGER REFERENCES Communities(id),
    authorId INTEGER REFERENCES Users(id),
    title VARCHAR(255),
    content TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Comments table
CREATE TABLE IF NOT EXISTS Comments (
    id SERIAL PRIMARY KEY,
    postId INTEGER REFERENCES Posts(id),
    authorId INTEGER REFERENCES Users(id),
    content TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Votes table
CREATE TABLE IF NOT EXISTS Votes (
    id SERIAL PRIMARY KEY,
    userId INTEGER REFERENCES Users(id),
    postId INTEGER REFERENCES Posts(id),
    voteType SMALLINT
);

-- Create Messages table
CREATE TABLE IF NOT EXISTS Messages (
    id SERIAL PRIMARY KEY,
    senderId INTEGER REFERENCES Users(id),
    receiverId INTEGER REFERENCES Users(id),
    content TEXT,
    sentAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Notifications table
CREATE TABLE IF NOT EXISTS Notifications (
    id SERIAL PRIMARY KEY,
    userId INTEGER REFERENCES Users(id),
    type VARCHAR(50),
    content TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMIT;
EOF

echo "Database migrations applied."