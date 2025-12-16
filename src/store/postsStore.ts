import { create } from 'zustand';
import type { Post, LoadingState, ApiError } from '../types';
import { apiService } from '../services/api';

interface PostsState {
  posts: Post[];
  selectedPost: Post | null;
  loadingState: LoadingState;
  error: ApiError | null;
  searchTerm: string;
  
  // Actions
  fetchPosts: () => Promise<void>;
  fetchPostById: (id: number) => Promise<void>;
  setSearchTerm: (term: string) => void;
  clearSelectedPost: () => void;
  clearError: () => void;
  
  // Computed (as functions)
  getFilteredPosts: () => Post[];
}

export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  selectedPost: null,
  loadingState: 'idle',
  error: null,
  searchTerm: '',

  fetchPosts: async () => {
    console.log('🔄 Fetching posts...');
    set({ loadingState: 'loading', error: null });
    try {
      const posts = await apiService.getPosts();
      console.log('✅ Posts fetched:', posts.length);
      set({ posts, loadingState: 'success' });
    } catch (error) {
      console.error('❌ Error fetching posts:', error);
      set({ 
        loadingState: 'error', 
        error: error as ApiError 
      });
    }
  },

  fetchPostById: async (id: number) => {
    set({ loadingState: 'loading', error: null, selectedPost: null });
    try {
      const post = await apiService.getPostById(id);
      set({ selectedPost: post, loadingState: 'success' });
    } catch (error) {
      set({ 
        loadingState: 'error', 
        error: error as ApiError 
      });
    }
  },

  setSearchTerm: (term: string) => {
    set({ searchTerm: term });
  },

  clearSelectedPost: () => {
    set({ selectedPost: null });
  },

  clearError: () => {
    set({ error: null });
  },

  getFilteredPosts: () => {
    const { posts, searchTerm } = get();
    if (!searchTerm.trim()) return posts;
    
    const lowerSearch = searchTerm.toLowerCase();
    return posts.filter(
      post =>
        post.title.toLowerCase().includes(lowerSearch) ||
        post.body.toLowerCase().includes(lowerSearch)
    );
  },
}));
