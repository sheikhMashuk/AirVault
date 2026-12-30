import { Button, company, TradePlate, useAuth } from '@airvault/shared-ui';

export default function Dashboard() {
  const { user } = useAuth();
  const opened = new Date(user.createdAt).toLocaleDateString('en-AU', { dateStyle: 'long' });

  return (
    <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
      <title>Your trade account | AirVault</title>
      <div>
        <h1 className="text-3xl wrap-break-word sm:text-4xl">Welcome, {user.name}</h1>
        <p className="mt-4 text-lg text-ink-soft">
          Your trade account opened on {opened}. You log in with{' '}
          <span className="font-semibold wrap-break-word text-ink">{user.email}</span>.
        </p>
        <h2 className="mt-10 text-xl">Need a part now?</h2>
        <p className="mt-2 text-ink-soft">Call the trade counter in {company.location}.</p>
        <Button variant="secondary" href={company.phoneLink} className="mt-4">
          Call {company.phone}
        </Button>
      </div>
      <TradePlate account={user} />
    </section>
  );
}
