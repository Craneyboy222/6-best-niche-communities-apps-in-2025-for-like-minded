/* TypeScript types */
export type User = {
  id: string;
  username: string;
  email: string;
  profileInfo: string;
  createdAt: Date;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: Date;
};

export type Post = {
  id: string;
  communityId: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: Date;
};

export type Vote = {
  id: string;
  userId: string;
  postId: string;
  voteType: 'upvote' | 'downvote';
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  sentAt: Date;
};

export type Notification = {
  id: string;
  userId: string;
  type: string;
  content: string;
  createdAt: Date;
};