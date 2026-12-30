import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import Button from './Button.jsx';
import Input from './Input.jsx';

export default function LoginForm() {
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    setSubmitting(true);

    try {
      await login(Object.fromEntries(new FormData(form)));
    } catch (loginError) {
      setError(loginError.message);
      setSubmitting(false);
      form.elements.password.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input label="Email" name="email" type="email" autoComplete="username" required />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      {error && (
        <p role="alert" className="font-semibold text-danger">
          {error}
        </p>
      )}
      <Button type="submit" loading={submitting} className="w-full">
        Log in
      </Button>
    </form>
  );
}
