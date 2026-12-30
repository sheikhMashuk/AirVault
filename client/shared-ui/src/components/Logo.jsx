export default function Logo({ label = 'Advanced Air Parts' }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="9" className="fill-ink" />
        <circle cx="20" cy="20" r="13" strokeWidth="2.5" className="fill-none stroke-white" />
        {[0, 120, 240].map((angle) => (
          <path
            key={angle}
            d="M20 20c-1-6 2-10 7-9 1 5-2 9-7 9Z"
            transform={`rotate(${angle} 20 20)`}
            className="fill-copper-light"
          />
        ))}
        <circle cx="20" cy="20" r="2.5" className="fill-white" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight font-stretch-110%">AirVault</span>
        <span className="mt-1 text-sm opacity-80">{label}</span>
      </span>
    </span>
  );
}
