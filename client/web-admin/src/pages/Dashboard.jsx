import { Button, request, useAuth } from '@airvault/shared-ui';
import { useEffect, useState } from 'react';

async function fetchHealth() {
  try {
    return await request('/health');
  } catch (error) {
    return error.data?.database ? error.data : null;
  }
}

function formatUptime(seconds) {
  if (seconds < 60) return 'Less than a minute';
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours ? `${hours} h ${minutes} min` : `${minutes} min`;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [health, setHealth] = useState(null);
  const [checking, setChecking] = useState(true);

  async function checkHealth() {
    setChecking(true);
    setHealth(await fetchHealth());
    setChecking(false);
  }

  useEffect(() => {
    checkHealth();
  }, []);

  const databaseConnected = health?.database === 'connected';
  const rows = [
    { label: 'API server', value: health ? 'Running' : 'Not reachable', healthy: Boolean(health) },
    {
      label: 'MongoDB database',
      value: databaseConnected ? 'Connected' : 'Not connected',
      healthy: databaseConnected,
    },
    { label: 'Running for', value: health ? formatUptime(health.uptime) : 'Unknown' },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl">System status</h1>
          <p className="mt-2 wrap-anywhere text-ink-soft">
            Logged in as {user.name} ({user.email})
          </p>
        </div>
        <Button variant="secondary" loading={checking} onClick={checkHealth}>
          Check again
        </Button>
      </div>
      <dl
        aria-live="polite"
        className="mt-8 divide-y divide-steel-200 rounded-xl border border-steel-200 bg-white text-lg"
      >
        {rows.map(({ label, value, healthy }) => (
          <div key={label} className="flex items-center justify-between gap-6 px-6 py-5">
            <dt>{label}</dt>
            <dd className="flex items-center gap-2.5 text-right font-semibold">
              {checking && !health ? (
                'Checking…'
              ) : (
                <>
                  {healthy !== undefined && (
                    <span
                      className={`size-3 shrink-0 rounded-full ${healthy ? 'bg-success' : 'bg-danger'}`}
                    />
                  )}
                  {value}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
