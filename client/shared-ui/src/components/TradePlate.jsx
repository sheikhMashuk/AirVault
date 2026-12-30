function formatAbn(abn = '') {
  const digits = abn.replace(/\D/g, '').slice(0, 11);
  return digits.replace(/^(\d{2})(\d{1,3})?(\d{1,3})?(\d{1,3})?$/, (match, ...groups) =>
    groups.slice(0, 4).filter(Boolean).join(' '),
  );
}

function Cell({ label, wide, children }) {
  return (
    <div className={`border-t border-ink/25 px-4 py-3 ${wide ? 'col-span-2' : 'odd:border-r'}`}>
      <dt className="plate-label text-ink-soft">{label}</dt>
      <dd className="mt-1 min-h-7 text-lg font-semibold wrap-break-word tabular-nums">
        {children}
      </dd>
    </div>
  );
}

export default function TradePlate({ account }) {
  return (
    <div className="plate rounded-xl border border-steel-400 p-7 shadow-lg shadow-ink/10">
      <div className="border border-ink/25 bg-white/35">
        <div className="flex items-baseline justify-between gap-4 px-4 py-3">
          <span className="text-2xl font-extrabold font-stretch-115%">AirVault</span>
          <span className="plate-label">Trade account</span>
        </div>
        <dl className="grid grid-cols-2">
          <Cell label="Business" wide>
            {account.businessName}
          </Cell>
          <Cell label="Account holder" wide>
            {account.name}
          </Cell>
          <Cell label="ABN">{formatAbn(account.abn)}</Cell>
          <Cell label="ARC licence">{account.licenceNumber?.toUpperCase()}</Cell>
        </dl>
      </div>
    </div>
  );
}
