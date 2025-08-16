#!/bin/bash

# Database seeding script

# Seed the database with initial data
echo "Seeding database..."

cat <<EOF | psql -h $DB_HOST -U $DB_USER -d your-database-name
BEGIN;

-- Insert initial users
INSERT INTO Users (username, email, passwordHash, profileInfo)
VALUES ('john_doe', 'john@example.com', 'hashedpassword', '{"bio": "Hello, I am John"}');

-- Insert initial communities
INSERT INTO Communities (name, description, createdBy)
VALUES ('General Discussion', 'A place for general topics', 1);

-- Insert initial posts
INSERT INTO Posts (communityId, authorId, title, content)
VALUES (1, 1, 'Welcome to General Discussion', 'Feel free to talk about anything here!');

COMMIT;
EOF

echo "Database seeding complete."