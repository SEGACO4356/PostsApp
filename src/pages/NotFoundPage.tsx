import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>Página no encontrada</h2>
      <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>
        La página que buscas no existe o ha sido movida.
      </p>
      <Link 
        to="/" 
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          background: 'var(--color-primary)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: 'var(--border-radius)',
        }}
      >
        Volver al inicio
      </Link>
    </div>
  );
}
