import { memo } from 'react';
import styles from './Spinner.module.css';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
  className?: string;
}

export const Spinner = memo(function Spinner({ 
  size = 'medium', 
  text,
  className = '' 
}: SpinnerProps) {
  const sizeClass = size !== 'medium' ? styles[`spinner--${size}`] : '';
  
  return (
    <div 
      className={styles.spinnerContainer}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div 
        className={`${styles.spinner} ${sizeClass} ${className}`}
        aria-hidden="true"
      />
      {text && <span className={styles.spinnerText}>{text}</span>}
      <span className="visually-hidden">
        {text || 'Cargando...'}
      </span>
    </div>
  );
});
