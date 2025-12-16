import { useEffect, useMemo, useCallback } from 'react';
import { usePostsStore, useUsersStore } from '../../../../store';
import { Spinner, ErrorMessage, EmptyState, SearchInput } from '../../../ui';
import { PostCard } from '../PostCard';
import styles from './PostList.module.css';

export function PostList() {
  const loadingState = usePostsStore((state) => state.loadingState);
  const error = usePostsStore((state) => state.error);
  const posts = usePostsStore((state) => state.posts);
  const searchTerm = usePostsStore((state) => state.searchTerm);
  const fetchPosts = usePostsStore((state) => state.fetchPosts);
  const setSearchTerm = usePostsStore((state) => state.setSearchTerm);
  
  const fetchUsers = useUsersStore((state) => state.fetchUsers);

  useEffect(() => {
    console.log('🚀 PostList mounted, fetching data...');
    fetchPosts();
    fetchUsers();
  }, []); // Empty deps - solo ejecutar al montar

  const filteredPosts = useMemo(() => {
    if (!searchTerm.trim()) return posts;
    
    const lowerSearch = searchTerm.toLowerCase();
    return posts.filter(
      post =>
        post.title.toLowerCase().includes(lowerSearch) ||
        post.body.toLowerCase().includes(lowerSearch)
    );
  }, [posts, searchTerm]);

  const handleRetry = useCallback(() => {
    fetchPosts();
    fetchUsers();
  }, []);

  if (loadingState === 'loading') {
    return <Spinner text="Cargando posts..." />;
  }

  if (loadingState === 'error' && error) {
    return (
      <ErrorMessage
        message={error.message}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <section aria-labelledby="posts-title">
      <header className={styles.postListHeader}>
        <div>
          <h1 id="posts-title" className={styles.postListTitle}>
            Posts
          </h1>
          <p className={styles.postCount}>
            {filteredPosts.length} {filteredPosts.length === 1 ? 'post encontrado' : 'posts encontrados'}
          </p>
        </div>
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar posts..."
          ariaLabel="Buscar en posts"
        />
      </header>

      {filteredPosts.length === 0 ? (
        <EmptyState
          title="No se encontraron posts"
          message={
            searchTerm
              ? `No hay posts que coincidan con "${searchTerm}"`
              : 'No hay posts disponibles en este momento.'
          }
        />
      ) : (
        <div 
          className={styles.postGrid}
          role="list"
          aria-label="Lista de posts"
        >
          {filteredPosts.map((post) => (
            <div key={post.id} role="listitem">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
