import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

const faces = [
  { side: 'front', glyph: '{ }' },
  { side: 'back', glyph: 'λ' },
  { side: 'right', glyph: '</>' },
  { side: 'left', glyph: '∑' },
  { side: 'top', glyph: '⌘' },
  { side: 'bottom', glyph: '01' },
];

const chips = ['React', 'Go', 'Rust'];

// Decorative hero object. Two layers of motion, split by job:
//  - the idle spin and orbit are CSS keyframes (constant, linear, on the compositor);
//  - the tilt toward the cursor is a spring on the wrapper, so it carries velocity and never snaps.
export default function Cube() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 1 };
  const rotateY = useSpring(useTransform(px, [-1, 1], [-22, 22]), spring);
  const rotateX = useSpring(useTransform(py, [-1, 1], [16, -16]), spring);

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    function onMove(e) {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, px, py]);

  return (
    <div className="stage enter enter-3d" style={{ '--d': '220ms' }} aria-hidden>
      <div className="stage-glow" />
      <motion.div className="tilt" style={{ rotateX, rotateY }}>
        <div className="cube">
          {faces.map((f) => (
            <div key={f.side} className={`cube-face cube-${f.side}`}>
              <span>{f.glyph}</span>
            </div>
          ))}
        </div>
        <div className="orbit">
          {chips.map((c, i) => (
            <span key={c} className="orbit-chip" style={{ '--i': i }}>
              {c}
            </span>
          ))}
        </div>
      </motion.div>
      <div className="stage-shadow" />
    </div>
  );
}
