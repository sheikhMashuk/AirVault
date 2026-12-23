import { AirVent } from 'lucide-react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';

const tones = {
  dark: {
    mark: 'bg-brand-700 text-white',
    dot: 'ring-white',
    name: 'text-brand-950',
    sub: 'text-slate-500',
    focus: 'focus-visible:outline-brand-600',
  },
  light: {
    mark: 'bg-white text-brand-800',
    dot: 'ring-brand-950',
    name: 'text-white',
    sub: 'text-brand-300',
    focus: 'focus-visible:outline-white',
  },
};

export interface LogoProps {
  /** `dark` on light backgrounds, `light` on dark ones (the footer). */
  tone?: keyof typeof tones;
  className?: string;
}

/**
 * AirVault logo (mark + wordmark) that links to the home page.
 * Stand-in artwork until the client supplies a final logo.
 */
export default function Logo({ tone = 'dark', className }: LogoProps) {
  const styles = tones[tone];

  return (
    <Link
      to="/"
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4',
        styles.focus,
        className,
      )}
    >
      <span
        className={cn('relative grid size-10 place-items-center rounded-xl shadow-sm', styles.mark)}
        aria-hidden="true"
      >
        <AirVent className="size-6" />
        <span
          className={cn('absolute -right-1 -bottom-1 size-3.5 rounded-full bg-accent-400 ring-3', styles.dot)}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('text-xl font-extrabold tracking-tight', styles.name)}>AirVault</span>
        <span className={cn('mt-1 text-[0.6875rem] font-semibold tracking-[0.12em] uppercase', styles.sub)}>
          Advanced Air Parts
        </span>
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
