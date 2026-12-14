import { useEffect, useRef, useState } from 'react';
import { useAnimate, useReducedMotion } from 'motion/react';
import { Garland, LinerPattern } from './Floral.jsx';
import { couple } from '../data.js';

const easeOut = [0.23, 1, 0.32, 1];
const easeInOut = [0.77, 0, 0.175, 1];
// Gentle ease-in-out (easeInOutSine) for the flap: the strong curve made its middle whip past too fast.
const easeFlap = [0.37, 0, 0.63, 1];

// The opening moment. Seen once per guest, so it gets the full delight budget —
// but it reads as one gesture: the seal is pressed → the flap swings open in 3D, showing its liner →
// the letter slides out → the envelope falls away and the page arrives.
export default function Intro({ onOpen, onReveal, onDone }) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const [inked, setInked] = useState(false);
  const started = useRef(false);

  // Write the names only once the script font has loaded, so the ink traces the real letterforms.
  useEffect(() => {
    let live = true;
    const go = () => live && setInked(true);
    const fallback = setTimeout(go, 1500);
    if (document.fonts?.load) document.fonts.load('96px "Pinyon Script"').then(go, go);
    else go();
    return () => {
      live = false;
      clearTimeout(fallback);
    };
  }, []);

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

    // The flap is driven frame by frame so that at the exact moment it passes edge-on (90°) it swaps
    // faces — outside with the seal → patterned liner — and tucks behind the letter. A sequence can't
    // time those discrete swaps reliably, and backface-visibility alone misbehaves once the seal animates.
    const el = scope.current;
    const flap = el.querySelector('.env-flap');
    const front = el.querySelector('.flap-front');
    const back = el.querySelector('.flap-back');
    let flipped = false;
    animate(0, 180, {
      duration: 1.9,
      ease: easeFlap,
      delay: 0.5,
      onUpdate: (deg) => {
        flap.style.transform = `rotateX(${deg}deg)`;
        if (!flipped && deg >= 90) {
          flipped = true;
          flap.style.zIndex = '1';
          front.style.opacity = '0';
          back.style.opacity = '1';
        }
      },
    });

    // The open flap fades as the envelope falls away. Only the liner face is faded, and only from that
    // moment: an opacity animation on the flap itself would flatten its 3D and hide the liner mid-swing.
    setTimeout(() => animate(back, { opacity: 0 }, { duration: 0.8, ease: easeOut }), 4700);

    // The page starts arriving while the envelope falls away, so the hand-off reads as one motion.
    // Paced to be watched: the flap takes its time, the letter rises slowly, and there's a short pause
    // with the letter out before the envelope falls away.
    setTimeout(onReveal, 5000);
    await animate([
      ['.intro-hint', { opacity: 0 }, { duration: 0.3, at: 0 }],
      ['.env-seal', { scale: [1, 0.9, 1] }, { duration: 0.45, ease: easeOut, at: 0 }],
      ['.intro-copy', { opacity: 0, y: -16 }, { duration: 0.9, ease: easeOut, at: 1.3 }],
      ['.env-letter', { y: '-64%' }, { duration: 1.6, ease: easeOut, at: 2.4 }],
      ['.env-part', { y: 90, opacity: 0 }, { duration: 1, ease: easeInOut, at: 4.7 }],
      ['.env-letter', { scale: 1.12, opacity: 0 }, { duration: 0.9, ease: easeOut, at: 4.9 }],
      [scope.current, { opacity: 0 }, { duration: 0.9, ease: easeOut, at: 5.1 }],
    ]);
    onDone();
  }

  return (
    <div className="intro" ref={scope} role="dialog" aria-label="Invitation envelope">
      <Garland className="intro-floral intro-floral-top" />

      <div className="intro-copy">
        <p className="intro-kicker">You are warmly invited to the Nikkah of</p>
        <svg className="ink-names" viewBox="0 0 640 150" data-inked={inked} role="img" aria-label={`${couple.groom} and ${couple.bride}`}>
          <text x="320" y="108" textAnchor="middle">
            {couple.groom} <tspan className="ink-amp">&amp;</tspan> {couple.bride}
          </text>
        </svg>
      </div>

      <button type="button" className="envelope" onClick={open} disabled={opening} aria-label="Tap to open the invitation">
        <div className="env-shadow env-part" />

        <div className="env-back env-part">
          <svg viewBox="0 0 100 70" preserveAspectRatio="none">
            <defs>
              <LinerPattern id="liner-back" />
            </defs>
            <rect width="100" height="70" rx="3" fill="url(#liner-back)" />
          </svg>
        </div>

        <div className="env-letter">
          <span className="letter-bismillah" lang="ar">
            بِسْمِ ٱللَّٰهِ
          </span>
          <span className="letter-names">
            {couple.groom[0]} <i>&amp;</i> {couple.bride[0]}
          </span>
          <span className="letter-label">Nikkah Invitation</span>
        </div>

        {/* Front of the envelope: side flaps and the bottom flap, each its own fold of paper. */}
        <div className="env-pocket env-part">
          <svg viewBox="0 0 100 70" preserveAspectRatio="none">
            <defs>
              <linearGradient id="fold-side" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2a5a4a" />
                <stop offset="1" stopColor="#214b3e" />
              </linearGradient>
              <linearGradient id="fold-bottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#2f6553" />
                <stop offset="1" stopColor="#285847" />
              </linearGradient>
            </defs>
            <path d="M0 0L49 37L0 70Z" fill="url(#fold-side)" />
            <path d="M100 0L51 37L100 70Z" fill="url(#fold-side)" />
            <path d="M0 70L50 31L100 70Z" fill="url(#fold-bottom)" />
            <path d="M0 70L50 31L100 70" className="fold-line" />
            <path d="M0 0L49 37M100 0L51 37" className="fold-line fold-line-soft" />
          </svg>
        </div>

        {/* The flap is two faces in 3D: the outside with the seal, and the patterned liner on its back. */}
        <div className="env-flap">
          <div className="flap-face flap-front">
            <svg viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flap-out" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#336b59" />
                  <stop offset="1" stopColor="#24503f" />
                </linearGradient>
              </defs>
              <path d="M0 0H100L50 40Z" fill="url(#flap-out)" />
              <path d="M0 0L50 40L100 0" className="fold-line" />
            </svg>
            <div className="env-seal">
              <span>
                {couple.groom[0]}
                <i>&amp;</i>
                {couple.bride[0]}
              </span>
            </div>
          </div>
          <div className="flap-face flap-back">
            <svg viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <LinerPattern id="liner-flap" />
              </defs>
              {/* Drawn point-up: this face is pre-flipped, so once the flap opens its wide edge sits on the hinge. */}
              <path d="M0 40H100L50 0Z" fill="url(#liner-flap)" />
              <path d="M0 40L50 0L100 40" className="fold-line" />
            </svg>
          </div>
        </div>
      </button>

      <p className="intro-hint">Tap the seal to open</p>

      <Garland className="intro-floral intro-floral-bottom" flip />
    </div>
  );
}
