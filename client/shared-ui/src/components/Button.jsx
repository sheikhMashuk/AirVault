import { LoaderCircle } from 'lucide-react';
import { Link } from 'react-router';

const variants = {
  primary: 'bg-copper text-white hover:bg-copper-dark',
  secondary: 'bg-white text-ink ring-1 ring-steel-400 ring-inset hover:ring-2 hover:ring-ink',
};

export default function Button({
  variant = 'primary',
  loading = false,
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-semibold whitespace-nowrap transition-colors disabled:cursor-wait disabled:opacity-70 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} disabled={loading} {...props}>
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
