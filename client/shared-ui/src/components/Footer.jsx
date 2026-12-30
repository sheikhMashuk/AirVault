import { Mail, MapPin, Phone } from 'lucide-react';
import { company } from '../config.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="bg-ink text-white [&_:focus-visible]:outline-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:gap-16">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-steel-200">
            HVAC and refrigeration parts for licensed Australian tradespeople.
          </p>
        </div>
        <address className="flex flex-col items-start gap-1 not-italic">
          <span className="flex min-h-10 items-center gap-3">
            <MapPin className="size-5 text-copper-light" aria-hidden="true" />
            {company.location}
          </span>
          <a href={company.phoneLink} className="flex min-h-10 items-center gap-3 hover:underline">
            <Phone className="size-5 text-copper-light" aria-hidden="true" />
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex min-h-10 items-center gap-3 hover:underline"
          >
            <Mail className="size-5 text-copper-light" aria-hidden="true" />
            {company.email}
          </a>
        </address>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-24 text-sm text-steel-200 sm:px-6 sm:pb-8">
        <p className="flex flex-wrap gap-x-8 gap-y-1 border-t border-white/20 pt-6">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <span>ABN {company.abn}</span>
        </p>
      </div>
    </footer>
  );
}
