import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { Arrow } from './Hero.jsx';
import { profile } from '../data.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact-card">
          <p className="eyebrow">04 — Contact</p>
          <h2 className="contact-title">
            Have something <em>ambitious</em> in mind?
          </h2>
          <p className="contact-sub">
            I'm taking on a small number of projects and full-time conversations. The fastest way to reach me is email.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary btn-large">
              {profile.email}
              <Arrow />
            </a>
            <button type="button" className="btn btn-ghost btn-large copy" data-copied={copied} onClick={copy}>
              {/* Both labels share one grid cell: no width jump, and a blurred crossfade between them and. */}
              <span className="copy-label" aria-hidden={copied}>
                Copy email
              </span>
              <span className="copy-label copy-done" aria-hidden={!copied}>
                Copied
              </span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email copied to clipboard' : ''}
            </span>
          </div>

          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
