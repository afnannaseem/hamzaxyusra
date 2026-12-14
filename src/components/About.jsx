import Reveal from './Reveal.jsx';
import { about, profile, stack } from '../data.js';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <Reveal className="section-head">
          <p className="eyebrow">03 — About</p>
          <h2 className="section-title">
            Craft at <em>every</em> layer
          </h2>
        </Reveal>

        <Reveal className="about-body">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="about-meta">
            <span>{profile.location}</span>
            <a href={profile.resume} className="link">
              Download résumé
            </a>
          </p>
        </Reveal>
      </div>

      <div className="marquee" aria-label="Technologies I work with">
        <div className="marquee-track">
          {/* Rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-list" aria-hidden={copy === 1 || undefined}>
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
