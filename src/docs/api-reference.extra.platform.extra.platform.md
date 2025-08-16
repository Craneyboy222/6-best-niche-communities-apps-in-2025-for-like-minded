
# API Reference

This document provides detailed information about the API endpoints available in the Enterprise Application.

## Authentication

### POST /api/register
- **Description**: Register a new user.
- **Request Parameters**: None
- **Request Body**:
  - `username`: Required, string
  - `email`: Required, string
  - `password`: Required, string
- **Response Codes**:
  - `201`: User registered successfully.
  - `400`: Invalid input.

### POST /api/login
- **Description**: User login.
- **Request Parameters**: None
- **Request Body**:
  - `email`: Required, string
  - `password`: Required, string
- **Response Codes**:
  - `200`: User logged in successfully.
  - `401`: Unauthorized.

## Community API

### GET /api/communities
- **Description**: Retrieve a list of communities.
- **Request Parameters**: None
- **Response Codes**:
  - `200`: List of communities.

### POST /api/communities
- **Description**: Create a new community.
- **Request Parameters**: None
- **Request Body**:
  - `name`: Required, string
  - `description`: Required, string
- **Response Codes**:
  - `201`: Community created successfully.
  - `400`: Invalid input.

## Posts API

### GET /api/posts/:id
- **Description**: Retrieve a specific post.
- **Path Parameters**:
  - `id`: Required, string
- **Response Codes**:
  - `200`: Details of the post.

### POST /api/posts/:id/comments
- **Description**: Add a comment to a post.
- **Path Parameters**:
  - `id`: Required, string
- **Request Body**:
  - `content`: Required, string
- **Response Codes**:
  - `201`: Comment added successfully.
  - `400`: Invalid input.

## Messaging API

### POST /api/messages
- **Description**: Send a private message to another user.
- **Request Parameters**: None
- **Request Body**:
  - `receiverId`: Required, string
  - `content`: Required, string
- **Response Codes**:
  - `201`: Message sent successfully.
  - `400`: Invalid input.

## Notifications API

### GET /api/notifications
- **Description**: Retrieve user notifications.
- **Request Parameters**: None
- **Response Codes**:
  - `200`: List of notifications.

## Error Handling
- Ensure proper error messages are returned with status codes.
- Log errors for debugging and monitoring.

## Security
- Use JWT for authentication.
- Secure all endpoints and data transmissions.
