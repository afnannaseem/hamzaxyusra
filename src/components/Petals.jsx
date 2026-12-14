// A few slow-falling petals. Purely decorative: CSS keyframes on transform/opacity only,
// sparse enough not to compete with the text, and off entirely under reduced motion.
const petals = [
  { left: 6, delay: 0, dur: 16, size: 12, drift: 40 },
  { left: 18, delay: -9, dur: 20, size: 9, drift: -30 },
  { left: 33, delay: -4, dur: 18, size: 14, drift: 50 },
  { left: 52, delay: -13, dur: 22, size: 10, drift: -40 },
  { left: 67, delay: -6, dur: 17, size: 13, drift: 30 },
  { left: 80, delay: -15, dur: 21, size: 9, drift: -50 },
  { left: 92, delay: -2, dur: 19, size: 11, drift: 35 },
];

export default function Petals() {
  return (
    <div className="petals" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            '--left': `${p.left}%`,
            '--delay': `${p.delay}s`,
            '--dur': `${p.dur}s`,
            '--size': `${p.size}px`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
