/**
 * @file API types
 */

import { User, UserProfile } from './user';
import { Community, Post, Comment, Vote, Message, Notification } from './database';

/**
 * API Response for fetching user details.
 */
export interface GetUserResponse {
  user: UserProfile;
}

/**
 * API Response for fetching communities.
 */
export interface GetCommunitiesResponse {
  communities: Community[];
}

/**
 * API Response for fetching posts in a community.
 */
export interface GetCommunityPostsResponse {
  posts: Post[];
}

/**
 * API Response for fetching comments on a post.
 */
export interface GetPostCommentsResponse {
  comments: Comment[];
}

/**
 * API Response for fetching notifications.
 */
export interface GetNotificationsResponse {
  notifications: Notification[];
}