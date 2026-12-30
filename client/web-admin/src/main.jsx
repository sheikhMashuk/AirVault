import '@airvault/shared-ui/styles.css';
import { AuthProvider } from '@airvault/shared-ui';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider requiredRole="admin">
      <App />
    </AuthProvider>
  </StrictMode>,
);
