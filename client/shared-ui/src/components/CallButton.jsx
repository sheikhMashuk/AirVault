import { Phone } from 'lucide-react';
import { company } from '../config.js';

export default function CallButton() {
  return (
    <a
      href={company.phoneLink}
      className="fixed right-4 bottom-4 z-10 flex min-h-13 items-center gap-3 rounded-full bg-ink px-6 font-semibold text-white shadow-lg ring-2 ring-white transition-colors hover:bg-copper"
    >
      <Phone className="size-5" aria-hidden="true" />
      <span className="sm:hidden">Call us</span>
      <span className="max-sm:hidden">Call {company.phone}</span>
    </a>
  );
}
