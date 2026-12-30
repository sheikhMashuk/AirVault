import { Button, Input, TradePlate, useAuth } from '@airvault/shared-ui';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

const fields = [
  { name: 'businessName', label: 'Business name', autoComplete: 'organization' },
  { name: 'abn', label: 'ABN', hint: '11 digits, such as 51 824 753 556', inputMode: 'numeric' },
  {
    name: 'licenceNumber',
    label: 'ARC licence number',
    hint: 'Shown on your refrigerant handling licence',
  },
  { name: 'name', label: 'Your full name', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    hint: 'At least 8 characters',
    autoComplete: 'new-password',
  },
];

export default function Register() {
  const { register } = useAuth();
  const formRef = useRef(null);
  const [account, setAccount] = useState({});
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    formRef.current.querySelector('[aria-invalid="true"]')?.focus();
  }, [errors]);

  function handleChange({ target }) {
    setAccount({ ...account, [target.name]: target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    setSubmitting(true);

    try {
      await register(details);
    } catch (error) {
      setMessage(error.message);
      setErrors(error.data?.errors ?? {});
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
      <title>Open a trade account | AirVault</title>
      <div>
        <h1 className="text-3xl sm:text-4xl">Open a trade account</h1>
        <p className="mt-3 text-lg text-ink-soft">
          For licensed HVAC and refrigeration businesses.
        </p>
        <form
          ref={formRef}
          noValidate
          onChange={handleChange}
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          {fields.map((field) => (
            <Input key={field.name} error={errors[field.name]} {...field} />
          ))}
          {message && (
            <p role="alert" className="font-semibold text-danger">
              {message}
            </p>
          )}
          <Button type="submit" loading={submitting} className="w-full">
            Open account
          </Button>
        </form>
        <p className="mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-copper underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-28">
          <TradePlate account={account} />
        </div>
      </div>
    </section>
  );
}
