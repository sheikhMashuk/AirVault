export default function NumberBadge({ number, active }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full font-bold text-white transition-colors ${
        active ? 'bg-copper' : 'bg-ink'
      }`}
    >
      {number}
    </span>
  );
}
