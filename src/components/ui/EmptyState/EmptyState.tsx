import { memo, type ReactNode } from 'react';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: ReactNode;
}

export const EmptyState = memo(function EmptyState({
  title = 'Sin resultados',
  message = 'No se encontraron elementos para mostrar.',
  icon,
}: EmptyStateProps) {
  return (
    <div 
      className={styles.emptyContainer}
      role="status"
      aria-live="polite"
    >
      {icon || (
        <svg
          className={styles.emptyIcon}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      )}
      <h2 className={styles.emptyTitle}>{title}</h2>
      <p className={styles.emptyMessage}>{message}</p>
    </div>
  );
});
