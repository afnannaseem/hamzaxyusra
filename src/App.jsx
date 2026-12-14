import { useEffect, useRef, useState } from 'react';
import Intro from './components/Intro.jsx';
import MusicToggle from './components/MusicToggle.jsx';
import Petals from './components/Petals.jsx';
import Hero from './components/Hero.jsx';
import Verse from './components/Verse.jsx';
import Invitation from './components/Invitation.jsx';
import Events from './components/Events.jsx';
import Closing from './components/Closing.jsx';
import { music } from './data.js';

export default function App() {
  const audio = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(true);
  // True when the guest paused on purpose, so we don't resume behind their back.
  const userPaused = useRef(false);

  // Lock scroll under the envelope; always start the invitation from the top.
  useEffect(() => {
    document.documentElement.classList.toggle('locked', !introDone);
    if (introDone) window.scrollTo(0, 0);
  }, [introDone]);

  // Pause when the guest switches apps, resume when they come back.
  useEffect(() => {
    function onVisibility() {
      const el = audio.current;
      if (!el || !revealed) return;
      if (document.hidden) el.pause();
      else if (!userPaused.current) el.play().catch(() => {});
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [revealed]);

  function startMusic() {
    audio.current?.play().catch(() => {});
  }

  function toggleMusic() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  }

  return (
    <div className={`app ${revealed ? 'is-open' : ''}`}>
      {!introDone && <Intro onOpen={startMusic} onReveal={() => setRevealed(true)} onDone={() => setIntroDone(true)} />}

      <Petals />

      <main inert={!revealed || undefined}>
        <Hero />
        <Verse />
        <Invitation />
        <Events />
        <Closing />
      </main>

      {hasMusic && <MusicToggle playing={playing} onToggle={toggleMusic} visible={revealed} />}

      <audio
        ref={audio}
        src={music}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setHasMusic(false)}
      />
    </div>
  );
}
