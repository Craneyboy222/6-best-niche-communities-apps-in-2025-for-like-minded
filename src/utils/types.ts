export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profileInfo: Record<string, any>;
  createdAt: Date;
}

export interface Community {
  id: number;
  name: string;
  description: string;
  createdBy: number;
  createdAt: Date;
}

export interface Post {
  id: number;
  communityId: number;
  authorId: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: number;
  postId: number;
  authorId: number;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vote {
  id: number;
  userId: number;
  postId: number;
  voteType: 'upvote' | 'downvote';
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  sentAt: Date;
}

export interface Notification {
  id: number;
  userId: number;
  type: string;
  content: string;
  createdAt: Date;
}