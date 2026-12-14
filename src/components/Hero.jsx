import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { profile } from '../data.js';
import Cube from './Cube.jsx';

// Decorative glow that drifts toward the cursor on a soft spring.
// Marketing surface, seen once per visit — the one place decoration is allowed.
function Glow() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 50, damping: 20, mass: 1 });
  const y = useSpring(my, { stiffness: 50, damping: 20, mass: 1 });

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    function onMove(e) {
      mx.set((e.clientX - window.innerWidth / 2) * 0.12);
      my.set((e.clientY - window.innerHeight / 2) * 0.12);
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, mx, my]);

  return (
    <motion.div className="hero-glow" style={{ x, y }} aria-hidden>
      <div className="hero-glow-a" />
      <div className="hero-glow-b" />
    </motion.div>
  );
}

export default function Hero() {
  const [lead, accent, tail] = profile.headline;

  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden />
      <Glow />
      <div className="container hero-layout">
        <div className="hero-inner">
          {/* Choreography: title leads; pill fades with it; sub → cube → CTAs → stats follow on shrinking gaps. */}
          <p className="pill enter enter-fade" style={{ '--d': '0ms' }}>
            <span className="pulse" aria-hidden />
            {profile.availability}
          </p>

          <h1 className="hero-title enter enter-lead">
            {lead} <em>{accent}</em> {tail}
          </h1>

          <p className="hero-sub enter" style={{ '--d': '110ms' }}>
            {profile.intro}
          </p>

          <div className="hero-ctas enter" style={{ '--d': '190ms', '--rise': '6px' }}>
            <a href="#work" className="btn btn-primary">
              View selected work
              <Arrow />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>

          <dl className="hero-stats enter enter-fade" style={{ '--d': '250ms' }}>
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Cube />
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
