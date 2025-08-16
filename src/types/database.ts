/**
 * @file Database types
 */

/**
 * Represents a community.
 */
export interface Community {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: Date;
}

/**
 * Represents a post in a community.
 */
export interface Post {
  id: string;
  communityId: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Represents a comment on a post.
 */
export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Represents a vote on a post.
 */
export interface Vote {
  id: string;
  userId: string;
  postId: string;
  voteType: 'upvote' | 'downvote';
}

/**
 * Represents a private message between users.
 */
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  sentAt: Date;
}

/**
 * Represents a notification for a user.
 */
export interface Notification {
  id: string;
  userId: string;
  type: string;
  content: string;
  createdAt: Date;
}