import { API_CONFIG, buildUrl } from '../config/api';
import type { Post, User, Comment, ApiError } from '../types';

class ApiService {
  private async fetchWithTimeout<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        const error: ApiError = {
          message: `Error ${response.status}: ${response.statusText}`,
          status: response.status,
        };
        throw error;
      }

      return response.json();
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw { message: 'Request timeout', status: 408 } as ApiError;
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // Posts
  async getPosts(): Promise<Post[]> {
    return this.fetchWithTimeout<Post[]>(buildUrl(API_CONFIG.ENDPOINTS.POSTS));
  }

  async getPostById(id: number): Promise<Post> {
    return this.fetchWithTimeout<Post>(buildUrl(API_CONFIG.ENDPOINTS.POSTS, id));
  }

  async getPostsByUser(userId: number): Promise<Post[]> {
    const url = `${buildUrl(API_CONFIG.ENDPOINTS.POSTS)}?userId=${userId}`;
    return this.fetchWithTimeout<Post[]>(url);
  }

  // Users
  async getUsers(): Promise<User[]> {
    return this.fetchWithTimeout<User[]>(buildUrl(API_CONFIG.ENDPOINTS.USERS));
  }

  async getUserById(id: number): Promise<User> {
    return this.fetchWithTimeout<User>(buildUrl(API_CONFIG.ENDPOINTS.USERS, id));
  }

  // Comments
  async getCommentsByPost(postId: number): Promise<Comment[]> {
    const url = `${buildUrl(API_CONFIG.ENDPOINTS.COMMENTS)}?postId=${postId}`;
    return this.fetchWithTimeout<Comment[]>(url);
  }
}

export const apiService = new ApiService();
