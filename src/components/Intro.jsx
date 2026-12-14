import { useRef, useState } from 'react';
import { useAnimate, useReducedMotion } from 'motion/react';
import { couple } from '../data.js';

const easeOut = [0.23, 1, 0.32, 1];
const easeInOut = [0.77, 0, 0.175, 1];

// The opening moment. Seen once per guest, so it gets the full delight budget —
// but it's still one gesture: seal breaks → flap lifts → letter rises → the page arrives.
export default function Intro({ onOpen, onReveal, onDone }) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const started = useRef(false);

  async function open() {
    if (started.current) return;
    started.current = true;
    setOpening(true);
    // Must run synchronously inside the tap: iOS only allows audio to start from a user gesture.
    onOpen();

    if (reduce) {
      onReveal();
      await animate(scope.current, { opacity: 0 }, { duration: 0.4 });
      onDone();
      return;
    }

    const q = (s) => scope.current.querySelector(s);
    // The overlay starts fading as the letter finishes rising, so the hand-off reads as one motion.
    setTimeout(onReveal, 1900);
    await animate([
      [q('.intro-hint'), { opacity: 0 }, { duration: 0.2, at: 0 }],
      [q('.env-seal'), { scale: 0.86, opacity: 0 }, { duration: 0.45, ease: easeOut, at: 0 }],
      [q('.env-flap'), { rotateX: 180 }, { duration: 0.8, ease: easeInOut, at: 0.25 }],
      // Halfway through its swing the flap passes behind the letter.
      [q('.env-flap'), { zIndex: 1 }, { duration: 0.01, at: 0.65 }],
      [q('.env-letter'), { y: '-58%' }, { duration: 0.9, ease: easeOut, at: 0.85 }],
      [q('.intro-copy'), { opacity: 0, y: -12 }, { duration: 0.5, ease: easeOut, at: 0.9 }],
      [scope.current, { opacity: 0, scale: 1.06 }, { duration: 0.7, ease: easeOut, at: 1.9 }],
    ]);
    onDone();
  }

  return (
    <div className="intro" ref={scope} role="dialog" aria-label="Invitation envelope">
      <div className="intro-copy">
        <p className="intro-kicker">You are warmly invited to the Nikkah of</p>
        <p className="intro-names">
          {couple.groom} <span>&amp;</span> {couple.bride}
        </p>
      </div>

      <button type="button" className="envelope" onClick={open} disabled={opening} aria-label="Tap to open the invitation">
        <div className="env-back" />
        <div className="env-letter">
          <span className="letter-bismillah" lang="ar">
            بِسْمِ ٱللَّٰهِ
          </span>
          <span className="letter-names">
            {couple.groom[0]} <i>&amp;</i> {couple.bride[0]}
          </span>
          <span className="letter-label">Nikkah Invitation</span>
        </div>
        <div className="env-pocket">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0 0 L50 52 L100 0" />
          </svg>
        </div>
        <div className="env-flap" />
        <div className="env-seal">
          <span>
            {couple.groom[0]}
            <i>&amp;</i>
            {couple.bride[0]}
          </span>
        </div>
      </button>

      <p className="intro-hint">Tap the seal to open</p>
    </div>
  );
}
