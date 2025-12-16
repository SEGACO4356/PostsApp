import { create } from 'zustand';
import type { User, LoadingState, ApiError } from '../types';
import { apiService } from '../services/api';

interface UsersState {
  users: User[];
  usersMap: Map<number, User>;
  loadingState: LoadingState;
  error: ApiError | null;
  
  // Actions
  fetchUsers: () => Promise<void>;
  getUserById: (id: number) => User | undefined;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  usersMap: new Map(),
  loadingState: 'idle',
  error: null,

  fetchUsers: async () => {
    // Avoid refetching if already loaded
    if (get().users.length > 0) return;
    
    set({ loadingState: 'loading', error: null });
    try {
      const users = await apiService.getUsers();
      const usersMap = new Map(users.map(user => [user.id, user]));
      set({ users, usersMap, loadingState: 'success' });
    } catch (error) {
      set({ 
        loadingState: 'error', 
        error: error as ApiError 
      });
    }
  },

  getUserById: (id: number) => {
    return get().usersMap.get(id);
  },
}));
