import { Phone } from 'lucide-react';
import { company, type PhoneNumber } from '@/config/site';
import { cn } from '@/lib/cn';

export interface StickyCallButtonProps {
  /** Number to dial. */
  phone?: PhoneNumber;
  /** Text above the number on screens 640px and wider. */
  label?: string;
  /** Text on phones. */
  shortLabel?: string;
  className?: string;
}

/**
 * Click-to-call button fixed to the bottom-right corner of every page.
 * Phones get a compact "Call now" pill; wider screens show the label and the full number.
 */
export default function StickyCallButton({
  phone = company.phone,
  label = 'Call to order',
  shortLabel = 'Call now',
  className,
}: StickyCallButtonProps) {
  return (
    <a
      href={phone.href}
      className={cn(
        'fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-14 items-center gap-3 rounded-full bg-accent-400 py-2 pr-5 pl-2 text-brand-950 shadow-lg ring-1 shadow-brand-950/25 ring-accent-500/60 transition hover:bg-accent-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:right-6 sm:bottom-6',
        className,
      )}
    >
      <span
        className="grid size-10 place-items-center rounded-full bg-brand-950 text-accent-300"
        aria-hidden="true"
      >
        <Phone className="size-5" />
      </span>
      <span className="text-sm font-bold sm:hidden">
        {shortLabel}
        <span className="sr-only"> {phone.display}</span>
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-xs font-semibold">{label}</span>
        <span className="text-base font-extrabold tracking-tight">{phone.display}</span>
      </span>
    </a>
  );
}
