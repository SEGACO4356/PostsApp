import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../../ui';
import { useUsersStore } from '../../../../store';
import type { Post } from '../../../../types';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
}

export const PostCard = memo(function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate();
  const getUserById = useUsersStore((state) => state.getUserById);
  const user = getUserById(post.userId);

  const handleClick = () => {
    navigate(`/posts/${post.id}`);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <Card
      onClick={handleClick}
      ariaLabel={`Ver post: ${post.title}`}
    >
      <div className={styles.postCard}>
        <span className={styles.postId}>Post #{post.id}</span>
        <h3 className={styles.postTitle}>{post.title}</h3>
        <p className={styles.postBody}>{post.body}</p>
        
        {user && (
          <div className={styles.postMeta}>
            <div 
              className={styles.authorAvatar}
              aria-hidden="true"
            >
              {getInitials(user.name)}
            </div>
            <div className={styles.authorInfo}>
              <span className={styles.authorName}>{user.name}</span>
              <span className={styles.authorEmail}>{user.email}</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
});
