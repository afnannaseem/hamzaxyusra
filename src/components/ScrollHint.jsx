import { useEffect, useState } from 'react';

// A clear "scroll down" pill fixed to the bottom of the screen, because the hero fills the whole
// phone screen and nothing else signals there's more below. It stays while there is more to see and
// leaves once the guest reaches the end. Tapping it moves to the next section.
export default function ScrollHint({ visible }) {
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const check = () => {
      const remaining = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setAtEnd(remaining < 80);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  function next(e) {
    e.preventDefault();
    // The first section whose top is still below the upper part of the screen.
    // Each page snaps to its top edge, so go to the first page that starts below the current one.
    const target = [...document.querySelectorAll('main > section, main > footer')].find(
      (el) => el.getBoundingClientRect().top > 8,
    );
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
  }

  const shown = visible && !atEnd;

  return (
    <a href="#invite" onClick={next} className="scroll-hint" data-visible={shown} aria-hidden={!shown} tabIndex={shown ? 0 : -1}>
      <span>Scroll down</span>
      <span className="scroll-hint-arrow" aria-hidden>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </a>
  );
}
