const benefits = [
  {
    title: 'Order it yourself',
    text: 'Skip the counter queue and the phone. Order from the workshop, the van or the roof.',
  },
  {
    title: 'See your trade price',
    text: 'Log in and every part shows the price for your account.',
  },
  {
    title: 'Get it dispatched',
    text: 'Orders go out with Australia Post or StarTrack, booked automatically.',
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-steel-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-3xl sm:text-4xl">Ordering that fits around the job</h2>
        <ul className="mt-10 grid divide-y-2 divide-dashed divide-steel-200 rounded-xl border-2 border-steel-200 lg:grid-cols-3 lg:divide-x-2 lg:divide-y-0">
          {benefits.map(({ title, text }) => (
            <li key={title} className="p-7 lg:p-9">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
