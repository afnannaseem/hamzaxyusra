// Gold divider: two hairlines meeting at an eight-pointed star.
export default function Ornament({ className = '' }) {
  return (
    <svg className={`ornament ${className}`} viewBox="0 0 240 24" aria-hidden>
      <line x1="0" y1="12" x2="100" y2="12" />
      <line x1="140" y1="12" x2="240" y2="12" />
      <circle cx="94" cy="12" r="1.6" />
      <circle cx="146" cy="12" r="1.6" />
      <rect x="112" y="4" width="16" height="16" />
      <rect x="112" y="4" width="16" height="16" transform="rotate(45 120 12)" />
      <circle cx="120" cy="12" r="2.4" className="ornament-dot" />
    </svg>
  );
}
