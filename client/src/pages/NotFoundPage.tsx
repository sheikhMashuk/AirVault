import { Link } from 'react-router';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <Container className="py-20 text-center sm:py-28">
      <title>Page not found | AirVault</title>
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-slate-600">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button as={Link} to="/">
          Back to home
        </Button>
        <Button as={Link} to="/shop" variant="secondary">
          Shop parts
        </Button>
      </div>
    </Container>
  );
}
