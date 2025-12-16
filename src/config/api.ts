export const API_CONFIG = {
  BASE_URL: 'https://jsonplaceholder.typicode.com',
  ENDPOINTS: {
    POSTS: '/posts',
    USERS: '/users',
    COMMENTS: '/comments',
  },
  TIMEOUT: 10000,
} as const;

export const buildUrl = (endpoint: string, id?: number | string): string => {
  const base = `${API_CONFIG.BASE_URL}${endpoint}`;
  return id !== undefined ? `${base}/${id}` : base;
};
