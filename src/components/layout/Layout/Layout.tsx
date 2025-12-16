import { memo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = memo(function Layout({ children }: LayoutProps) {
  return (
    <>
      <a href="#main-content" className={styles.skipLink}>
        Saltar al contenido principal
      </a>
      
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logo} aria-label="Ir al inicio">
            <div className={styles.logoIcon} aria-hidden="true">
              P
            </div>
            <span className={styles.logoText}>PostsApp</span>
          </Link>
          
          <nav className={styles.nav} aria-label="Navegación principal">
            <Link to="/" className={styles.navLink}>
              Inicio
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>
            © {new Date().getFullYear()} PostsApp — Prueba técnica Frontend
          </p>
        </div>
      </footer>
    </>
  );
});
