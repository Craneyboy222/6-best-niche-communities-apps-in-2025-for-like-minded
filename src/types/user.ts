/**
 * @file User types
 */

/**
 * Represents a user in the application.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  profileInfo?: string;
  createdAt: Date;
}

/**
 * Represents a user profile including activity tracking.
 */
export interface UserProfile extends User {
  activityLog: Activity[];
}

/**
 * Represents a user's activity.
 */
export interface Activity {
  id: string;
  userId: string;
  type: 'post' | 'comment' | 'vote';
  targetId: string;
  createdAt: Date;
}