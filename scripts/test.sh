#!/bin/bash

# Test script for the enterprise application

# Run unit tests
echo "Running unit tests..."
npm test

# Run security audit
echo "Running security audit..."
npm audit

echo "All tests and audits complete."