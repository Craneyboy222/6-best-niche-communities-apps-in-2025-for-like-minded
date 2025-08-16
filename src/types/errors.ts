/**
 * @file Error types
 */

/**
 * Represents a generic error in the application.
 */
export interface AppError {
  code: string;
  message: string;
}

/**
 * Represents an error returned from the server.
 */
export interface ServerError extends AppError {
  status: number;
}