/**
 * @file Common types
 */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Represents pagination information for paginated API responses.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

/**
 * Represents a paginated response.
 */
export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: Pagination;
}