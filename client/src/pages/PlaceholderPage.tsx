import { Wrench } from 'lucide-react';
import { Link } from 'react-router';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';

export interface PlaceholderPageProps {
  title: string;
  description?: string;
}

/**
 * Stand-in for routes whose screens arrive in later tasks, so every header and footer link
 * already resolves to a real page.
 */
export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <Container className="py-16 sm:py-24">
      <title>{`${title} | AirVault`}</title>
      <div className="mx-auto max-w-xl text-center">
        <span
          className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100"
          aria-hidden="true"
        >
          <Wrench className="size-6" />
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">{title}</h1>
        {description && <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>}
        <p className="mt-2 text-sm font-medium text-slate-500">This page is coming soon.</p>
        <Button as={Link} to="/" className="mt-8">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
