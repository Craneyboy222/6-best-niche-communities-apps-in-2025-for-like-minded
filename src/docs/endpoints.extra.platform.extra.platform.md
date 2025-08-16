
# API Endpoints Documentation

## User Registration and Authentication

### POST /api/register
- **Description**: Register a new user.
- **Request Body**:
  - `username`: string
  - `email`: string
  - `password`: string
- **Responses**:
  - `201`: User registered successfully.
  - `400`: Invalid input.

### POST /api/login
- **Description**: User login.
- **Request Body**:
  - `email`: string
  - `password`: string
- **Responses**:
  - `200`: User logged in successfully.
  - `401`: Unauthorized.

## Community Management

### GET /api/communities
- **Description**: Retrieve a list of communities.
- **Responses**:
  - `200`: List of communities.

### POST /api/communities
- **Description**: Create a new community.
- **Request Body**:
  - `name`: string
  - `description`: string
- **Responses**:
  - `201`: Community created successfully.
  - `400`: Invalid input.

## Posts and Comments

### GET /api/posts/:id
- **Description**: Retrieve a specific post.
- **Responses**:
  - `200`: Details of the post.

### POST /api/posts/:id/comments
- **Description**: Add a comment to a post.
- **Request Body**:
  - `content`: string
- **Responses**:
  - `201`: Comment added successfully.
  - `400`: Invalid input.

## Messaging

### POST /api/messages
- **Description**: Send a private message to another user.
- **Request Body**:
  - `receiverId`: string
  - `content`: string
- **Responses**:
  - `201`: Message sent successfully.
  - `400`: Invalid input.

## Notifications

### GET /api/notifications
- **Description**: Retrieve user notifications.
- **Responses**:
  - `200`: List of notifications.
