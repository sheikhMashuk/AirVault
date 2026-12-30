import { Footer, Header, LogoutButton, useAuth } from '@airvault/shared-ui';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p role="status" className="p-8 text-lg">
        Loading…
      </p>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header label="Web admin">{user && <LogoutButton />}</Header>
      <main className="flex-1">{user ? <Dashboard /> : <Login />}</main>
      <Footer />
    </div>
  );
}
