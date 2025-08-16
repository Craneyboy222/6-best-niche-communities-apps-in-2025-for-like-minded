#!/bin/bash

# Deployment script for the enterprise application

# Build the application
echo "Building the application..."
./scripts/build.sh

# Deploy to AWS
export AWS_REGION=your-aws-region
echo "Deploying to AWS..."
aws s3 sync ./build s3://your-s3-bucket-name --region $AWS_REGION
aws ec2 create-deployment --application-name YourAppName --deployment-group-name YourDeploymentGroupName --region $AWS_REGION

echo "Deployment complete."