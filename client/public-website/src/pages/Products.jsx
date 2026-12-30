import { useState } from 'react';
import { useLocation } from 'react-router';
import NumberBadge from '../components/NumberBadge.jsx';
import SystemDiagram from '../components/SystemDiagram.jsx';
import { products } from '../products.js';

export default function Products() {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(hash.slice(1) || products[0].id);

  return (
    <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
      <title>Products | AirVault</title>
      <div>
        <h1 className="text-4xl sm:text-5xl">Parts for the whole system</h1>
        <p className="mt-4 text-lg text-ink-soft">
          Residential, commercial and industrial ranges. The numbers match the diagram.
        </p>
      </div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-28">
          <SystemDiagram activeId={activeId} onSelect={setActiveId} />
        </div>
      </div>
      <ol>
        {products.map(({ id, name, description }, index) => (
          <li
            key={id}
            id={id}
            onPointerEnter={() => setActiveId(id)}
            className={`flex gap-4 border-t-2 py-6 transition-colors ${
              id === activeId ? 'border-copper' : 'border-steel-200'
            }`}
          >
            <NumberBadge number={index + 1} active={id === activeId} />
            <div>
              <h2 className="text-xl">{name}</h2>
              <p className="mt-1 text-ink-soft">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
