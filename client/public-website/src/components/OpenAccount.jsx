import { Button, TradePlate, USER_PANEL_URL } from '@airvault/shared-ui';
import { Check } from 'lucide-react';

const requirements = [
  'Your business name and ABN',
  'Your ARC refrigerant handling licence number',
  'A work email address',
];

export default function OpenAccount() {
  return (
    <section className="bg-steel-100">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <div>
          <h2 className="text-3xl sm:text-4xl">What you need to open an account</h2>
          <ul className="mt-6 space-y-3 text-lg">
            {requirements.map((requirement) => (
              <li key={requirement} className="flex gap-3">
                <Check className="mt-0.5 size-6 shrink-0 text-copper" aria-hidden="true" />
                {requirement}
              </li>
            ))}
          </ul>
          <Button href={`${USER_PANEL_URL}/register`} className="mt-8">
            Open a trade account
          </Button>
        </div>
        <TradePlate account={{ businessName: 'Your business', name: 'Your name' }} />
      </div>
    </section>
  );
}
