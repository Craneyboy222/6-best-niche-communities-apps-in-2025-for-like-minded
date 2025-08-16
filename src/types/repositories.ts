import { User, Community, Post, Comment, Vote, Message, Notification } from './models';

export interface UserRepository {
  createUser(user: User): Promise<User>;
  findUserByEmail(email: string): Promise<User | undefined>;
  findUserById(id: number): Promise<User | undefined>;
}

export interface CommunityRepository {
  createCommunity(community: Community): Promise<Community>;
  findCommunityById(id: number): Promise<Community | undefined>;
}

export interface PostRepository {
  createPost(post: Post): Promise<Post>;
  findPostsByCommunityId(communityId: number): Promise<Post[]>;
  findPostById(id: number): Promise<Post | undefined>;
}

export interface CommentRepository {
  createComment(comment: Comment): Promise<Comment>;
  findCommentsByPostId(postId: number): Promise<Comment[]>;
}

export interface VoteRepository {
  createVote(vote: Vote): Promise<Vote>;
  findVotesByPostId(postId: number): Promise<Vote[]>;
}

export interface MessageRepository {
  createMessage(message: Message): Promise<Message>;
  findMessagesByUserId(userId: number): Promise<Message[]>;
}

export interface NotificationRepository {
  createNotification(notification: Notification): Promise<Notification>;
  findNotificationsByUserId(userId: number): Promise<Notification[]>;
}