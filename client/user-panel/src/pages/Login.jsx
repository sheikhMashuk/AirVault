import { LoginForm } from '@airvault/shared-ui';
import { Link } from 'react-router';

export default function Login() {
  return (
    <section className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <title>Log in | AirVault</title>
      <h1 className="text-3xl sm:text-4xl">Log in to your trade account</h1>
      <div className="mt-8 rounded-xl border border-steel-200 bg-white p-6 sm:p-8">
        <LoginForm />
      </div>
      <p className="mt-6">
        New to AirVault?{' '}
        <Link to="/register" className="font-semibold text-copper underline underline-offset-4">
          Open a trade account
        </Link>
      </p>
    </section>
  );
}
