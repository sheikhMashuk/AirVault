import { useId } from 'react';

export default function Input({ label, hint, error, ...props }) {
  const id = useId();
  const message = error || hint;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? `${id}-message` : undefined}
        className={`h-12 w-full rounded-lg border bg-white px-3.5 text-base transition-colors ${
          error ? 'border-danger' : 'border-steel-400 hover:border-ink'
        }`}
        {...props}
      />
      {message && (
        <p
          id={`${id}-message`}
          className={`mt-1.5 text-sm ${error ? 'font-semibold text-danger' : 'text-ink-soft'}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
