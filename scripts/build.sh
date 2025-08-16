#!/bin/bash

# Build script for the enterprise application

# Install dependencies
echo "Installing dependencies..."
npm ci

# Build frontend and backend
echo "Building frontend..."
npm run build:frontend
echo "Building backend..."
npm run build:backend

# Minify and bundle assets
echo "Minifying and bundling assets..."
npm run minify-assets

# Prepare Docker image
echo "Preparing Docker image..."
docker build -t your-application-name .

echo "Build complete."