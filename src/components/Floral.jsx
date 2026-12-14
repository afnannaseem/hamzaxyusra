import { useId } from 'react';

// Hand-built botanical illustration: roses, buds, blossoms, leaves and eucalyptus,
// composed into garlands and sprigs. Everything is vector, so it stays crisp on any phone.

const tones = {
  blush: ['#fde9e6', '#f2bfbc', '#d98d95', '#b45f6f'],
  peach: ['#fff0e2', '#f7c9a6', '#e49e78', '#c0704f'],
  // Green-tinged white, like lisianthus: pairs with ivory so an all-white bouquet still has depth.
  cream: ['#ffffff', '#eef1e3', '#c5cdb0', '#8f9c78'],
  ivory: ['#fffdf6', '#f5e7cf', '#dcc39c', '#b3925f'],
};

function Defs({ uid }) {
  return (
    <defs>
      {Object.entries(tones).map(([name, [l, m, d]]) => (
        <radialGradient key={name} id={`${uid}-${name}`} cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor={l} />
          <stop offset="0.55" stopColor={m} />
          <stop offset="1" stopColor={d} />
        </radialGradient>
      ))}
      <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9bb98f" />
        <stop offset="1" stopColor="#4d6e4b" />
      </linearGradient>
      <linearGradient id={`${uid}-leafLight`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c3d6b2" />
        <stop offset="1" stopColor="#7c9c70" />
      </linearGradient>
      <linearGradient id={`${uid}-sage`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c9d8cf" />
        <stop offset="1" stopColor="#7f9b8c" />
      </linearGradient>
    </defs>
  );
}

function Rose({ x, y, s = 1, rot = 0, tone = 'blush', uid }) {
  const [, m, d, dd] = tones[tone];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle r="20" fill={`url(#${uid}-${tone})`} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M-13 -9 Q0 -21 13 -9" transform={`rotate(${a})`} fill="none" stroke={d} strokeWidth="1.1" strokeLinecap="round" opacity="0.75" />
      ))}
      {[30, 102, 174, 246, 318].map((a) => (
        <path key={a} d="M-8 -5 Q0 -13 8 -5" transform={`rotate(${a})`} fill={m} stroke={d} strokeWidth="1" strokeLinecap="round" />
      ))}
      <path d="M0 0m-1.5 0a1.5 1.5 0 1 1 3 0a3.5 3.5 0 1 1 -7 0a5.5 5.5 0 1 1 11 0" fill="none" stroke={dd} strokeWidth="1.1" strokeLinecap="round" />
    </g>
  );
}

function Leaf({ x, y, len = 30, rot = 0, tone = 'leaf', uid }) {
  const w = len * 0.32;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M0 0C${len * 0.25} ${-w} ${len * 0.7} ${-w} ${len} 0C${len * 0.7} ${w * 0.8} ${len * 0.25} ${w * 0.8} 0 0Z`}
        fill={`url(#${uid}-${tone})`}
      />
      <path d={`M1 0Q${len * 0.5} ${-w * 0.12} ${len * 0.92} 0`} stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" fill="none" />
    </g>
  );
}

function Eucalyptus({ x, y, rot = 0, s = 1, uid }) {
  const leaves = [
    [8, -2, 1], [17, -3.5, -1], [26, -4.5, 1], [35, -5, -1], [44, -5, 1], [53, -4.5, -1], [62, -3.5, 1],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C20 -5 45 -7 70 -3" stroke="#7f9b8c" strokeWidth="0.9" fill="none" />
      {leaves.map(([lx, ly, side], i) => (
        <ellipse key={i} cx={lx} cy={ly + side * 5} rx="5" ry="4.2" fill={`url(#${uid}-sage)`} opacity="0.95" />
      ))}
    </g>
  );
}

function Bud({ x, y, rot = 0, s = 1, tone = 'blush', uid }) {
  const [, , d] = tones[tone];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C-6 -5 -5 -14 0 -18C5 -14 6 -5 0 0Z" fill={`url(#${uid}-${tone})`} stroke={d} strokeWidth="0.6" />
      <path d="M0 0C-5 -2 -6 -7 -4 -10M0 0C5 -2 6 -7 4 -10" stroke="#5f7f58" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Blossom({ x, y, s = 1, color = '#fffaf0' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} r="2.7" cx="0" cy="-3.4" transform={`rotate(${a})`} fill={color} stroke="#e8d3b4" strokeWidth="0.4" />
      ))}
      <circle r="1.7" fill="#d9b877" />
    </g>
  );
}

// One side of a garland, growing rightward from (0, 0).
function Spray({ uid, a = 'ivory', b = 'cream', c = 'ivory' }) {
  const p = { uid };
  return (
    <g>
      <path d="M0 0C40 6 90 2 150 18S215 40 235 46" stroke="#6f8f6a" strokeWidth="1.3" fill="none" />
      <Eucalyptus {...p} x={16} y={-6} rot={-16} s={1.3} />
      <Leaf {...p} x={22} y={3} len={34} rot={-38} />
      <Leaf {...p} x={38} y={5} len={30} rot={44} tone="leafLight" />
      <Leaf {...p} x={72} y={4} len={36} rot={-24} />
      <Leaf {...p} x={98} y={6} len={28} rot={50} tone="sage" />
      <Leaf {...p} x={132} y={14} len={34} rot={-10} tone="leafLight" />
      <Leaf {...p} x={162} y={23} len={28} rot={54} />
      <Leaf {...p} x={198} y={35} len={26} rot={8} tone="sage" />
      <Rose {...p} x={60} y={-1} s={0.85} tone={a} rot={20} />
      <Rose {...p} x={120} y={11} s={0.58} tone={b} rot={-30} />
      <Bud {...p} x={178} y={26} rot={70} tone={c} />
      <Bud {...p} x={214} y={42} rot={100} s={0.8} tone={a} />
      <Blossom x={90} y={-14} />
      <Blossom x={148} y={4} s={0.9} />
      <Blossom x={36} y={-18} s={0.8} />
      <Blossom x={196} y={22} s={0.7} />
    </g>
  );
}

// A full garland: a rose cluster in the middle with sprays reaching out to both sides.
// flip turns it upside down for the bottom of a page.
export function Garland({ className = '', flip = false }) {
  const uid = useId().replace(/:/g, '');
  const p = { uid };
  return (
    <svg className={`floral ${className}`} viewBox="-250 -62 500 132" aria-hidden>
      <Defs uid={uid} />
      <g transform={flip ? 'scale(1 -1)' : undefined}>
        <g className="sway">
          <Spray uid={uid} />
        </g>
        <g transform="scale(-1 1)">
          <g className="sway sway-alt">
            <Spray uid={uid} a="cream" b="ivory" c="cream" />
          </g>
        </g>
        <Leaf {...p} x={-8} y={10} len={40} rot={112} />
        <Leaf {...p} x={8} y={10} len={40} rot={68} tone="leafLight" />
        <Leaf {...p} x={-14} y={-14} len={30} rot={-130} tone="sage" />
        <Leaf {...p} x={14} y={-14} len={30} rot={-50} />
        <Rose {...p} x={-30} y={-2} s={0.9} tone="cream" rot={-20} />
        <Rose {...p} x={30} y={-2} s={0.9} tone="ivory" rot={25} />
        <Rose {...p} x={0} y={4} s={1.3} tone="ivory" />
        <Blossom x={-16} y={-22} />
        <Blossom x={17} y={-22} s={0.9} />
        <Blossom x={-46} y={14} s={0.8} />
        <Blossom x={46} y={14} s={0.8} />
      </g>
    </svg>
  );
}

// A small corner sprig, for decorating a card.
export function Sprig({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const p = { uid };
  return (
    <svg className={`floral ${className}`} viewBox="-12 -40 150 90" aria-hidden>
      <Defs uid={uid} />
      <g className="sway">
        <path d="M0 0C30 4 70 0 120 14" stroke="#6f8f6a" strokeWidth="1.2" fill="none" />
        <Eucalyptus {...p} x={40} y={2} rot={-10} s={1.1} />
        <Leaf {...p} x={30} y={3} len={30} rot={42} tone="leafLight" />
        <Leaf {...p} x={70} y={5} len={30} rot={-30} />
        <Leaf {...p} x={100} y={10} len={24} rot={40} tone="sage" />
        <Bud {...p} x={118} y={14} rot={80} s={0.8} tone="cream" />
        <Rose {...p} x={14} y={0} s={0.9} tone="ivory" />
        <Blossom x={56} y={-12} />
        <Blossom x={88} y={-4} s={0.8} />
      </g>
    </svg>
  );
}

// The envelope liner: dusty rose paper with a fine gold lattice and a tiny gold point at each crossing.
// Deep enough to read against the green envelope, quiet enough to stay elegant.
export function LinerPattern({ id }) {
  return (
    <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="8" fill="#c98f8c" />
      <path d="M0 0H8M0 0V8" stroke="#f1d9a8" strokeWidth="0.22" opacity="0.6" />
      <circle r="0.55" fill="#f1d9a8" opacity="0.85" />
    </pattern>
  );
}
