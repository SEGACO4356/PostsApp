import { describe, it, expect, beforeEach, vi } from 'vitest';
import { usePostsStore } from './postsStore';
import { apiService } from '../services/api';

// Mock the API service
vi.mock('../services/api', () => ({
  apiService: {
    getPosts: vi.fn(),
    getPostById: vi.fn(),
  },
}));

describe('postsStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    usePostsStore.setState({
      posts: [],
      selectedPost: null,
      loadingState: 'idle',
      error: null,
      searchTerm: '',
    });
    vi.clearAllMocks();
  });

  it('has initial state', () => {
    const state = usePostsStore.getState();
    
    expect(state.posts).toEqual([]);
    expect(state.selectedPost).toBeNull();
    expect(state.loadingState).toBe('idle');
    expect(state.error).toBeNull();
    expect(state.searchTerm).toBe('');
  });

  it('fetches posts successfully', async () => {
    const mockPosts = [
      { id: 1, userId: 1, title: 'Test Post', body: 'Test body' },
      { id: 2, userId: 1, title: 'Another Post', body: 'Another body' },
    ];
    
    vi.mocked(apiService.getPosts).mockResolvedValue(mockPosts);
    
    await usePostsStore.getState().fetchPosts();
    
    const state = usePostsStore.getState();
    expect(state.posts).toEqual(mockPosts);
    expect(state.loadingState).toBe('success');
    expect(state.error).toBeNull();
  });

  it('handles fetch posts error', async () => {
    const mockError = { message: 'Network error', status: 500 };
    vi.mocked(apiService.getPosts).mockRejectedValue(mockError);
    
    await usePostsStore.getState().fetchPosts();
    
    const state = usePostsStore.getState();
    expect(state.posts).toEqual([]);
    expect(state.loadingState).toBe('error');
    expect(state.error).toEqual(mockError);
  });

  it('filters posts by search term', () => {
    const mockPosts = [
      { id: 1, userId: 1, title: 'React Tutorial', body: 'Learn React' },
      { id: 2, userId: 1, title: 'Vue Guide', body: 'Learn Vue' },
      { id: 3, userId: 1, title: 'Angular Basics', body: 'Learn Angular with React patterns' },
    ];
    
    usePostsStore.setState({ posts: mockPosts });
    
    usePostsStore.getState().setSearchTerm('react');
    
    const filtered = usePostsStore.getState().getFilteredPosts();
    
    expect(filtered).toHaveLength(2);
    expect(filtered[0].title).toBe('React Tutorial');
    expect(filtered[1].title).toBe('Angular Basics');
  });

  it('returns all posts when search term is empty', () => {
    const mockPosts = [
      { id: 1, userId: 1, title: 'Post 1', body: 'Body 1' },
      { id: 2, userId: 1, title: 'Post 2', body: 'Body 2' },
    ];
    
    usePostsStore.setState({ posts: mockPosts, searchTerm: '' });
    
    const filtered = usePostsStore.getState().getFilteredPosts();
    
    expect(filtered).toEqual(mockPosts);
  });

  it('fetches single post by id', async () => {
    const mockPost = { id: 1, userId: 1, title: 'Single Post', body: 'Post body' };
    vi.mocked(apiService.getPostById).mockResolvedValue(mockPost);
    
    await usePostsStore.getState().fetchPostById(1);
    
    const state = usePostsStore.getState();
    expect(state.selectedPost).toEqual(mockPost);
    expect(state.loadingState).toBe('success');
  });

  it('clears selected post', () => {
    usePostsStore.setState({
      selectedPost: { id: 1, userId: 1, title: 'Post', body: 'Body' },
    });
    
    usePostsStore.getState().clearSelectedPost();
    
    expect(usePostsStore.getState().selectedPost).toBeNull();
  });
});
