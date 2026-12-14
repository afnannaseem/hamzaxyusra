import Reveal, { useInView } from './Reveal.jsx';
import Ornament from './Ornament.jsx';
import { Garland } from './Floral.jsx';
import { couple, events, rsvp } from '../data.js';
import { fullDate } from '../format.js';

export default function Closing() {
  const rsvpUrl = rsvp.whatsapp
    ? `https://wa.me/${rsvp.whatsapp}?text=${encodeURIComponent(
        `Assalamu alaikum! I'd love to attend the Nikkah of ${couple.groom} & ${couple.bride}. InshaAllah see you there.`,
      )}`
    : null;

  return (
    <>
      {rsvpUrl && (
        <section className="section">
          <Reveal className="rsvp">
            <p className="label">Kindly respond</p>
            <h2 className="section-title">Will you join us?</h2>
            <p className="rsvp-by">{rsvp.by}</p>
            <a className="btn btn-solid btn-wide" href={rsvpUrl} target="_blank" rel="noreferrer">
              RSVP on WhatsApp
            </a>
          </Reveal>
        </section>
      )}

      <footer className="footer">
        <ClosingNote />
        <Reveal className="footer-inner">
          <Ornament />
          <p className="footer-names">
            {couple.groom} <span>&amp;</span> {couple.bride}
          </p>
          <p className="footer-date">{fullDate(events[0].start)}</p>
          <Garland className="footer-floral" flip />
        </Reveal>
      </footer>
    </>
  );
}

// Writes itself in ink, like the names on the envelope, the first time the last page comes into view.
function ClosingNote() {
  const ref = useInView();
  return (
    <svg ref={ref} className="ink-closing" viewBox="0 0 640 210" role="img" aria-label="We can't wait for you to be part of our happiness.">
      <text x="320" y="86" textAnchor="middle">We can&rsquo;t wait for you</text>
      <text x="320" y="176" textAnchor="middle">to be part of our happiness</text>
    </svg>
  );
}
