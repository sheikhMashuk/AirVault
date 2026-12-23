import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';
import { productCategories } from '@/config/site';

/** Interim home page: enough to show the shared layout. The full home page is a later task. */
export default function HomePage() {
  return (
    <section className="bg-linear-to-b from-brand-50 to-white">
      <title>AirVault | HVAC &amp; Refrigeration Spare Parts</title>
      <Container className="py-16 sm:py-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-xs ring-1 ring-brand-100">
            <span className="size-1.5 rounded-full bg-accent-500" aria-hidden="true" />
            For licensed HVAC &amp; refrigeration trades
          </p>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance text-brand-950 sm:text-5xl lg:text-6xl">
            Trade HVAC parts, dispatched Australia-wide.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Order compressors, fan motors, run capacitors, filtration media and refrigeration
            brassware online at trade pricing, with dispatch through Australia Post and StarTrack.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/shop" size="lg" rightIcon={<ArrowRight aria-hidden="true" />}>
              Shop parts
            </Button>
            <Button as={Link} to="/trade-account" size="lg" variant="secondary">
              Open a trade account
            </Button>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-sm font-semibold text-slate-500">Product ranges</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/shop?category=${category.slug}`}
                  className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs ring-1 ring-slate-200 transition-colors hover:text-brand-700 hover:ring-brand-300"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
