import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import Reveal from './Reveal.jsx';
import { categories, projects } from '../data.js';

const spring = { type: 'spring', duration: 0.45, bounce: 0.12 };

export default function Work() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">01 — Selected work</p>
          <h2 className="section-title">
            Things I've <em>built</em>
          </h2>
        </Reveal>

        <Reveal className="tabs" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              className="tab"
              onClick={() => setActive(c)}
            >
              {active === c && <motion.span layoutId="tab-pill" className="tab-pill" transition={spring} />}
              <span className="tab-label">{c}</span>
            </button>
          ))}
        </Reveal>

        <Reveal group className="grid">
          {/* popLayout: leaving cards stop taking space at once, so siblings close the gap while they fade. */}
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                className="grid-cell"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1, transition: spring }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] } }}
                transition={spring}
              >
                <ProjectCard project={p} delay={[0, 70, 130, 180, 220, 250][i] ?? 250} />
              </motion.div>
            ))}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

const tiltSpring = { stiffness: 200, damping: 20, mass: 0.6 };

function ProjectCard({ project, delay }) {
  const reduce = useReducedMotion();
  // Pointer position across the card, -1..1 on each axis. Springs give the tilt weight and let it settle on leave.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-1, 1], [-8, 8]), tiltSpring);
  const rotateX = useSpring(useTransform(py, [-1, 1], [6, -6]), tiltSpring);
  // The window inside the art drifts further than the card tilts — parallax reads as depth.
  const winX = useSpring(useTransform(px, [-1, 1], [-14, 14]), tiltSpring);
  const winY = useSpring(useTransform(py, [-1, 1], [-10, 10]), tiltSpring);

  function onPointerMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    // Mouse only: on touch the "hover" is a tap, and a tilt would stick until the next tap.
    if (reduce || e.pointerType !== 'mouse') return;
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  function onPointerLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div className="card-shell reveal-item" style={{ '--d': `${delay}ms` }}>
      <motion.a
        href={project.href}
        className="card"
        style={{ '--hue': project.hue, rotateX, rotateY, transformPerspective: 1000 }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div className="card-art" aria-hidden>
          <motion.div className="card-window" style={{ x: winX, y: winY }}>
            <div className="card-dots">
              <i />
              <i />
              <i />
            </div>
            <div className="card-lines">
              <span style={{ width: '62%' }} />
              <span style={{ width: '84%' }} />
              <span style={{ width: '45%' }} />
              <span style={{ width: '70%' }} />
            </div>
          </motion.div>
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="card-title">
            {project.title}
            <svg className="card-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </h3>
          <p className="card-desc">{project.description}</p>
          <ul className="card-tags">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </motion.a>
    </div>
  );
}
