import { Button, CallButton, Footer, Header } from '@airvault/shared-ui';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header links={links}>
        <Button to="/contact">Ask about a part</Button>
      </Header>
      <main className="flex-1">
        <Outlet />
        <CallButton />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/products', element: <Products /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
