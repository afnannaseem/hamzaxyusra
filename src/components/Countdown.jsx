import { useEffect, useState } from 'react';

function remaining(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    done: ms === 0,
    units: [
      { label: 'Days', value: Math.floor(ms / 86400000) },
      { label: 'Hours', value: Math.floor(ms / 3600000) % 24 },
      { label: 'Minutes', value: Math.floor(ms / 60000) % 60 },
      { label: 'Seconds', value: Math.floor(ms / 1000) % 60 },
    ],
  };
}

// Ticks every second, so the digits change without animation — motion on something
// that updates this often would only make it feel slow.
export default function Countdown({ target }) {
  const [state, setState] = useState(() => remaining(target));

  useEffect(() => {
    const id = setInterval(() => setState(remaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (state.done) {
    return <p className="countdown-done">Alhamdulillah - the day is here.</p>;
  }

  return (
    <div className="countdown" role="timer" aria-label="Time until the Nikkah">
      {state.units.map((u) => (
        <div key={u.label} className="countdown-unit">
          <span className="countdown-value">{String(u.value).padStart(2, '0')}</span>
          <span className="countdown-label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
