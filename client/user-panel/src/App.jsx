import { Footer, Header, LogoutButton, useAuth } from '@airvault/shared-ui';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

function Layout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p role="status" className="p-8 text-lg">
        Loading your account…
      </p>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header label="Trade account">{user && <LogoutButton />}</Header>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

function GuestRoute() {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <Outlet />;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [{ path: '/', element: <Dashboard /> }],
      },
      {
        element: <GuestRoute />,
        children: [
          { path: '/login', element: <Login /> },
          { path: '/register', element: <Register /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
