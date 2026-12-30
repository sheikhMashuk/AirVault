import { LoginForm } from '@airvault/shared-ui';

export default function Login() {
  return (
    <section className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <h1 className="text-3xl sm:text-4xl">Admin login</h1>
      <div className="mt-8 rounded-xl border border-steel-200 bg-white p-6 sm:p-8">
        <LoginForm />
      </div>
    </section>
  );
}
