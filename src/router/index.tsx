import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '../components/layout';
import { Spinner } from '../components/ui';

// Lazy loading for better performance
const HomePage = lazy(() => 
  import('../pages/HomePage').then(m => ({ default: m.HomePage }))
);
const PostPage = lazy(() => 
  import('../pages/PostPage').then(m => ({ default: m.PostPage }))
);
const NotFoundPage = lazy(() => 
  import('../pages/NotFoundPage').then(m => ({ default: m.NotFoundPage }))
);

const LoadingFallback = () => <Spinner text="Cargando..." />;

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <HomePage />
        </Suspense>
      </Layout>
    ),
  },
  {
    path: '/posts/:id',
    element: (
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <PostPage />
        </Suspense>
      </Layout>
    ),
  },
  {
    path: '*',
    element: (
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <NotFoundPage />
        </Suspense>
      </Layout>
    ),
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
