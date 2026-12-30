import { Button, USER_PANEL_URL } from '@airvault/shared-ui';
import { useState } from 'react';
import { Link } from 'react-router';
import HowItWorks from '../components/HowItWorks.jsx';
import NumberBadge from '../components/NumberBadge.jsx';
import OpenAccount from '../components/OpenAccount.jsx';
import SystemDiagram from '../components/SystemDiagram.jsx';
import { products } from '../products.js';

export default function Home() {
  const [activeId, setActiveId] = useState('compressors');

  return (
    <>
      <title>AirVault | HVAC and refrigeration parts for the trade</title>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl leading-[1.08] sm:text-5xl xl:text-6xl">
              Your HVAC trade counter, now online
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Advanced Air Parts supplies HVAC and refrigeration parts to licensed tradespeople
              across Australia. Order for yourself at your trade price, and we send it by Australia
              Post or StarTrack.
            </p>
            <div className="mt-8 grid gap-3 sm:flex">
              <Button href={`${USER_PANEL_URL}/register`}>Open a trade account</Button>
              <Button variant="secondary" to="/products">
                See the parts we stock
              </Button>
            </div>
          </div>
          <SystemDiagram activeId={activeId} onSelect={setActiveId} />
        </div>
        <ol className="mt-10 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-6">
          {products.map(({ id, name }, index) => (
            <li key={id}>
              <Link
                to={`/products#${id}`}
                onPointerEnter={() => setActiveId(id)}
                onFocus={() => setActiveId(id)}
                className={`flex h-full items-center gap-3 border-t-2 py-4 leading-tight font-semibold transition-colors ${
                  id === activeId ? 'border-copper' : 'border-steel-200'
                }`}
              >
                <NumberBadge number={index + 1} active={id === activeId} />
                {name}
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <HowItWorks />
      <OpenAccount />
    </>
  );
}
