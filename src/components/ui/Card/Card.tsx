import { memo, type ReactNode, type KeyboardEvent } from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
  elevated?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const Card = memo(function Card({
  children,
  onClick,
  elevated = false,
  className = '',
  ariaLabel,
}: CardProps) {
  const isClickable = !!onClick;
  
  const handleKeyDown = (e: KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  const cardClasses = [
    styles.card,
    isClickable && styles['card--clickable'],
    elevated && styles['card--elevated'],
    className,
  ].filter(Boolean).join(' ');

  return (
    <article
      className={cardClasses}
      onClick={onClick}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      tabIndex={isClickable ? 0 : undefined}
      role={isClickable ? 'button' : undefined}
      aria-label={ariaLabel}
    >
      {children}
    </article>
  );
});
