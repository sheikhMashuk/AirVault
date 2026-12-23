import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import {
  company as defaultCompany,
  footerColumns,
  type Company,
  type FooterColumn,
} from '@/config/site';
import Container from './Container';
import Logo from './Logo';

// Read once when the module loads, so rendering stays pure.
const CURRENT_YEAR = new Date().getFullYear();

export interface FooterProps {
  /** Link groups. */
  columns?: FooterColumn[];
  /** Business details. */
  company?: Company;
}

/**
 * Brand footer: logo, company summary and contact details, link columns, and the legal line
 * with the trading entity, ABN and Guildford location.
 */
export default function Footer({ columns = footerColumns, company = defaultCompany }: FooterProps) {
  const { address, phone, email } = company;
  const locality = `${address.suburb} ${address.state} ${address.postcode}`;

  return (
    <footer className="bg-brand-950 text-brand-200">
      <Container className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-6">{company.blurb}</p>
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" aria-hidden="true" />
              <span>{`${locality}, ${address.country}`}</span>
            </p>
            <p>
              <a href={phone.href} className="inline-flex items-center gap-3 hover:text-white">
                <Phone className="size-4 shrink-0 text-accent-400" aria-hidden="true" />
                {phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-3 break-all hover:text-white">
                <Mail className="size-4 shrink-0 text-accent-400" aria-hidden="true" />
                {email}
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-white">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm underline-offset-4 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <div className="border-t border-white/10">
        {/* The extra bottom padding keeps this line clear of the floating call button. */}
        <Container className="flex flex-col gap-2 pt-6 pb-24 text-xs text-brand-300 sm:flex-row sm:justify-between sm:gap-6">
          <p>{`© ${CURRENT_YEAR} ${company.legalName} · ABN ${company.abn} · ${locality}`}</p>
          <p>Supplying licensed Australian tradespeople · Dispatch via Australia Post &amp; StarTrack</p>
        </Container>
      </div>
    </footer>
  );
}
