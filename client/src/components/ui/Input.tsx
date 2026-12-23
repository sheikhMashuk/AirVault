import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface InputProps extends Omit<ComponentProps<'input'>, 'className'> {
  /** Visible label. Always pass one; use `hideLabel` to keep it for screen readers only. */
  label: ReactNode;
  hideLabel?: boolean;
  /** Helper text under the field. */
  hint?: ReactNode;
  /** Error message; turns the field red and marks it invalid. */
  error?: ReactNode;
  /** Icon shown inside the field on the left. */
  leadingIcon?: ReactNode;
  /** Classes for the wrapper. */
  className?: string;
  /** Classes for the <input> itself. */
  inputClassName?: string;
}

/**
 * Labelled input for every text-like type: text, email, tel, password, search, number …
 * The hint and error are linked to the field with aria-describedby, and an error also sets
 * aria-invalid. Every other prop (name, value, onChange, placeholder, autoComplete, ref …)
 * goes straight to the <input>.
 */
export default function Input({
  label,
  hideLabel = false,
  hint,
  error,
  leadingIcon,
  id,
  type = 'text',
  required,
  className,
  inputClassName,
  'aria-describedby': ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [ariaDescribedBy, hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn('text-sm font-medium text-slate-800', hideLabel && 'sr-only')}
      >
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 [&_svg]:size-[1.125rem]"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <input
          {...props}
          id={inputId}
          type={type}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            // text-base on phones stops iOS Safari zooming in on focus.
            'block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 shadow-xs transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/20 focus:outline-hidden disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-500 sm:text-sm',
            leadingIcon && 'pl-10',
            error && 'border-red-500 hover:border-red-500 focus:border-red-600 focus:ring-red-600/20',
            inputClassName,
          )}
        />
      </div>

      {hint && (
        <p id={hintId} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
