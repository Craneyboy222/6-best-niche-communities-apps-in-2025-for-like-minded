#!/bin/bash

# Setup script for the enterprise application

# Install necessary packages
echo "Installing necessary packages..."
npm install

# Set environment variables
echo "Setting environment variables..."
export NODE_ENV=production
export DB_HOST=your-db-host
export DB_USER=your-db-user
export DB_PASS=your-db-password
export JWT_SECRET=your-jwt-secret
export AWS_ACCESS_KEY_ID=your-aws-access-key-id
export AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key

# Initialize database
echo "Initializing database..."
./scripts/migrate.sh
./scripts/seed.sh

echo "Setup complete."