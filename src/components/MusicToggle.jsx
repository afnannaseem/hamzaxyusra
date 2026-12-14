export default function MusicToggle({ playing, onToggle, visible }) {
  return (
    <button
      type="button"
      className="music"
      data-visible={visible}
      data-playing={playing}
      onClick={onToggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
    >
      <span className="music-bars" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
