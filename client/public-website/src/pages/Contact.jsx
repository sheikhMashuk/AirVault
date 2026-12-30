import { Button, company } from '@airvault/shared-ui';
import PartEnquiry from '../components/PartEnquiry.jsx';

export default function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <title>Contact | AirVault</title>
      <h1 className="max-w-2xl text-4xl sm:text-5xl">Talk to the trade counter</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {company.name} is based in {company.location}. We supply residential, commercial and
        industrial HVAC spare parts to licensed tradespeople across Australia.
      </p>
      <dl className="mt-10 grid max-w-3xl gap-8 border-t-2 border-steel-200 pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-ink-soft">Phone</dt>
          <dd className="mt-1 text-lg font-semibold">{company.phone}</dd>
        </div>
        <div>
          <dt className="text-ink-soft">Email</dt>
          <dd className="mt-1 text-lg font-semibold">{company.email}</dd>
        </div>
        <div>
          <dt className="text-ink-soft">Trade counter</dt>
          <dd className="mt-1 text-lg font-semibold">{company.location}</dd>
        </div>
      </dl>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href={company.phoneLink}>Call us</Button>
        <PartEnquiry />
      </div>
    </section>
  );
}
