import { useEffect, useState } from 'react';

// A clear "scroll down" pill fixed to the bottom of the screen, because the hero fills the whole
// phone screen and nothing else signals there's more below. It leaves as soon as the guest scrolls,
// and tapping it does the scrolling for them.
export default function ScrollHint({ visible }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const shown = visible && !scrolled;

  return (
    <a href="#invite" className="scroll-hint" data-visible={shown} aria-hidden={!shown} tabIndex={shown ? 0 : -1}>
      <span>Scroll down</span>
      <span className="scroll-hint-arrow" aria-hidden>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </a>
  );
}
