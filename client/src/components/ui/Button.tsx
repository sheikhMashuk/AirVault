import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/cn';

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variants = {
  primary:
    'bg-brand-700 text-white shadow-sm hover:bg-brand-800 active:bg-brand-900 focus-visible:outline-brand-700',
  accent:
    'bg-accent-400 text-brand-950 shadow-sm hover:bg-accent-300 active:bg-accent-500 focus-visible:outline-brand-700',
  secondary:
    'bg-white text-slate-900 shadow-xs ring-1 ring-slate-300 ring-inset hover:bg-slate-50 active:bg-slate-100 focus-visible:outline-brand-700',
  ghost:
    'text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 focus-visible:outline-brand-700',
  danger:
    'bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-800 focus-visible:outline-red-600',
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: "h-12 px-6 text-base [&_svg:not([class*='size-'])]:size-5",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

interface ButtonOwnProps<T extends ElementType> {
  /** Element or component to render instead of <button>, e.g. `Link` for navigation. */
  as?: T;
  variant?: ButtonVariant;
  /** `md` and `lg` meet the 44px touch-target size. */
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Shows a spinner, sets aria-busy and disables the button. */
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Only used on a native <button>; defaults to "button" so it never submits by accident. */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  className?: string;
  /** The button label. */
  children?: ReactNode;
}

/** Button's own props plus every prop of the element or component it renders. */
export type ButtonProps<T extends ElementType = 'button'> = ButtonOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof ButtonOwnProps<T>>;

/**
 * Shared button. Renders a native <button type="button"> by default, or the element or
 * component passed in `as`, e.g. `<Button as={Link} to="/shop">` for navigation styled as a
 * button. Any other prop (onClick, form, aria-*, to …) is passed through.
 */
export default function Button<T extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  type,
  className,
  children,
  ...props
}: ButtonProps<T>) {
  const Component: ElementType = as ?? 'button';
  const isNativeButton = Component === 'button';
  const isDisabled = disabled || loading;

  return (
    <Component
      {...props}
      {...(isNativeButton
        ? { type: type ?? 'button', disabled: isDisabled }
        : { 'aria-disabled': isDisabled || undefined })}
      aria-busy={loading || undefined}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
    >
      {loading ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </Component>
  );
}
