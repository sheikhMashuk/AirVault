import { Link } from 'react-router';
import { products } from '../products.js';

const WIDTH = 600;
const HEIGHT = 500;

const OUTDOOR_COIL = `M54 216${'h28a8 8 0 0 1 0 16h-28a8 8 0 0 0 0 16'.repeat(6)}`;
const INDOOR_COIL = `M392 108${'h96a9 9 0 0 1 0 18h-96a9 9 0 0 0 0 18'.repeat(2)}`;
const LIQUID_LINE = 'M54 408v10a8 8 0 0 0 8 8H330a12 12 0 0 0 12-12V192a12 12 0 0 1 12-12h38';
const SUCTION_LINE = 'M392 108h-52a12 12 0 0 0-12 12v240a12 12 0 0 1-12 12H226';

function Fan({ x, y, scale = 1, spinning }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="50" />
      <g className={spinning ? 'animate-[spin_2s_linear_infinite] motion-reduce:animate-none' : ''}>
        {[0, 120, 240].map((angle) => (
          <path
            key={angle}
            d="M0 0C-4-24 8-42 28-38 32-18 18 0 0 0Z"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <circle r="10" className="fill-current" />
    </g>
  );
}

function Pipe({ path, width, className }) {
  return (
    <>
      <path d={path} strokeWidth={width} className={className} />
      <path
        d={path}
        strokeWidth="2"
        strokeDasharray="6 18"
        className="animate-flow stroke-white motion-reduce:animate-none"
      />
    </>
  );
}

export default function SystemDiagram({ activeId, onSelect }) {
  const partProps = (id) => ({
    className: `stroke-current transition-colors ${
      id === activeId ? 'fill-copper-tint text-copper' : 'fill-white text-ink'
    }`,
    onPointerEnter: () => onSelect(id),
  });

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Air-conditioning system with the six product ranges numbered on it"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full"
      >
        <rect x="296" y="20" width="14" height="460" className="fill-steel-200" />
        <text x="30" y="52" className="fill-ink-soft text-lg font-medium">
          Outside
        </text>
        <text x="29" y="90" className="fill-copper text-4xl font-bold">
          38°
        </text>
        <text x="534" y="52" className="fill-ink-soft text-lg font-medium">
          Inside
        </text>
        <text x="533" y="90" className="fill-frost text-4xl font-bold">
          22°
        </text>

        <g className="fill-white stroke-ink">
          <rect x="30" y="190" width="216" height="250" rx="10" />
          <rect x="366" y="80" width="150" height="360" rx="10" />
        </g>
        <path d="M20 446h236M352 446h178" strokeWidth="8" className="stroke-steel-200" />

        <path d={OUTDOOR_COIL} strokeWidth="5" className="stroke-copper" />
        <path d={INDOOR_COIL} strokeWidth="5" className="stroke-frost" />
        <path d="M202 340v-10a10 10 0 0 0-10-10H90" strokeWidth="5" className="stroke-copper" />
        <Pipe path={LIQUID_LINE} width="6" className="stroke-copper" />
        <Pipe path={SUCTION_LINE} width="10" className="stroke-frost" />
        <path
          d="M127 350v-48M142 380h36"
          strokeWidth="2"
          strokeDasharray="3 5"
          className="stroke-ink-soft"
        />

        <g {...partProps('fan-motors')}>
          <Fan x="160" y="262" spinning={activeId === 'fan-motors'} />
          <Fan x="440" y="246" scale="0.8" spinning={activeId === 'fan-motors'} />
        </g>
        <g {...partProps('compressors')}>
          <path d="M178 360a24 24 0 0 1 48 0v50h-48Z" />
          <path d="M178 362h48M172 412h60" />
        </g>
        <g {...partProps('run-capacitors')}>
          <path d="M119 358v-9M127 358v-9M135 358v-9" />
          <rect x="112" y="358" width="30" height="48" rx="5" />
          <path d="M112 370h30" />
        </g>
        <g {...partProps('refrigeration-brassware')}>
          <rect x="251" y="360" width="22" height="24" rx="3" />
          <rect x="251" y="415" width="22" height="22" rx="3" />
          <rect x="344" y="97" width="18" height="22" rx="3" />
          <rect x="350" y="170" width="16" height="20" rx="3" />
          <path
            d="M258 360v24M266 360v24M258 415v22M266 415v22M350 97v22M356 97v22M355 170v20M361 170v20"
            strokeWidth="1.5"
          />
        </g>
        <g {...partProps('hvac-spare-parts')}>
          <rect x="384" y="306" width="112" height="46" rx="4" />
          <rect x="394" y="318" width="24" height="22" rx="2" className="fill-current" />
          <path d="M430 320h22M430 329h32M430 338h14" />
          <path d="M482 321v0M482 337v0" strokeWidth="6" />
        </g>
        <g {...partProps('air-filtration-media')}>
          <rect x="384" y="368" width="112" height="48" rx="4" />
          <path d="m390 408 10-32 10 32 10-32 10 32 10-32 10 32 10-32 10 32 10-32 10 32" />
        </g>

        <path
          d="M410 70V36m-7 9 7-9 7 9M440 70V36m-7 9 7-9 7 9M470 70V36m-7 9 7-9 7 9"
          className="stroke-frost"
        />
        <path
          d="M410 492v-32m-7 9 7-9 7 9M440 492v-32m-7 9 7-9 7 9M470 492v-32m-7 9 7-9 7 9"
          className="stroke-copper"
        />

        {products.map(({ id, callout, part }) => (
          <g key={id} className={id === activeId ? 'text-copper' : 'text-ink-soft'}>
            <path
              d={`M${callout.x} ${callout.y}L${part.x} ${part.y}`}
              strokeWidth="1.5"
              className="stroke-current"
            />
            <circle cx={part.x} cy={part.y} r="3" className="fill-current" />
          </g>
        ))}
      </svg>

      {products.map(({ id, callout }, index) => (
        <Link
          key={id}
          to={`/products#${id}`}
          tabIndex={-1}
          aria-hidden="true"
          onPointerEnter={() => onSelect(id)}
          style={{ left: `${(callout.x / WIDTH) * 100}%`, top: `${(callout.y / HEIGHT) * 100}%` }}
          className={`absolute grid size-6 -translate-1/2 place-items-center rounded-full text-sm font-bold text-white transition-colors sm:size-8 sm:text-base ${
            id === activeId ? 'bg-copper' : 'bg-ink'
          }`}
        >
          {index + 1}
        </Link>
      ))}
    </div>
  );
}
