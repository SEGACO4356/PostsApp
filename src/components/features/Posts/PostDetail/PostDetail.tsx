import { useEffect, useState, useCallback, memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePostsStore, useUsersStore } from '../../../../store';
import { apiService } from '../../../../services/api';
import { Spinner, ErrorMessage, EmptyState } from '../../../ui';
import type { Comment as CommentType } from '../../../../types';
import styles from './PostDetail.module.css';

export function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const selectedPost = usePostsStore((state) => state.selectedPost);
  const loadingState = usePostsStore((state) => state.loadingState);
  const error = usePostsStore((state) => state.error);
  const fetchPostById = usePostsStore((state) => state.fetchPostById);
  const clearSelectedPost = usePostsStore((state) => state.clearSelectedPost);
  
  const fetchUsers = useUsersStore((state) => state.fetchUsers);
  const getUserById = useUsersStore((state) => state.getUserById);
  
  const [comments, setComments] = useState<CommentType[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const postId = parseInt(id, 10);
      fetchPostById(postId);
      fetchUsers();
      
      // Fetch comments
      setCommentsLoading(true);
      apiService.getCommentsByPost(postId)
        .then(setComments)
        .catch(console.error)
        .finally(() => setCommentsLoading(false));
    }

    return () => {
      clearSelectedPost();
    };
  }, [id]); // Solo id como dependencia

  const handleBack = useCallback(() => {
    navigate('/');
  }, []);

  const handleRetry = useCallback(() => {
    if (id) {
      fetchPostById(parseInt(id, 10));
    }
  }, [id]);

  if (loadingState === 'loading') {
    return <Spinner text="Cargando post..." />;
  }

  if (loadingState === 'error' && error) {
    return (
      <ErrorMessage
        title="Error al cargar el post"
        message={error.message}
        onRetry={handleRetry}
      />
    );
  }

  if (!selectedPost) {
    return (
      <EmptyState
        title="Post no encontrado"
        message="El post que buscas no existe o ha sido eliminado."
      />
    );
  }

  const author = getUserById(selectedPost.userId);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <article className={styles.postDetail}>
      <button
        type="button"
        className={styles.backButton}
        onClick={handleBack}
        aria-label="Volver a la lista de posts"
      >
        <svg
          className={styles.backIcon}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Volver
      </button>

      <header className={styles.postHeader}>
        <div className={styles.postId}>Post #{selectedPost.id}</div>
        <h1 className={styles.postTitle}>{selectedPost.title}</h1>
        <p className={styles.postBody}>{selectedPost.body}</p>
      </header>

      {author && (
        <aside 
          className={styles.authorSection}
          aria-labelledby="author-label"
        >
          <div 
            className={styles.authorAvatar}
            aria-hidden="true"
          >
            {getInitials(author.name)}
          </div>
          <div className={styles.authorInfo}>
            <span id="author-label" className={styles.authorLabel}>
              Escrito por
            </span>
            <span className={styles.authorName}>{author.name}</span>
            <span className={styles.authorMeta}>
              {author.email} · {author.company.name}
            </span>
          </div>
        </aside>
      )}

      <section 
        className={styles.commentsSection}
        aria-labelledby="comments-title"
      >
        <h2 id="comments-title" className={styles.commentsTitle}>
          Comentarios ({comments.length})
        </h2>
        
        {commentsLoading ? (
          <Spinner size="small" text="Cargando comentarios..." />
        ) : comments.length === 0 ? (
          <EmptyState
            title="Sin comentarios"
            message="Este post aún no tiene comentarios."
          />
        ) : (
          <div className={styles.commentsList} role="list">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

const CommentItem = memo(function CommentItem({ comment }: { comment: CommentType }) {
  return (
    <article className={styles.comment} role="listitem">
      <header className={styles.commentHeader}>
        <span className={styles.commentName}>{comment.name}</span>
        <span className={styles.commentEmail}>{comment.email}</span>
      </header>
      <p className={styles.commentBody}>{comment.body}</p>
    </article>
  );
});
