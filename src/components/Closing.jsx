import Reveal from './Reveal.jsx';
import Ornament from './Ornament.jsx';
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

      <section className="section">
        <Reveal className="dua">
          <p className="dua-ar" lang="ar" dir="rtl">
            بَارَكَ ٱللَّٰهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="dua-en">“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”</p>
          <p className="dua-note">Your presence and your duas would mean the world to us.</p>
        </Reveal>
      </section>

      <footer className="footer">
        <Reveal className="footer-inner">
          <Ornament />
          <p className="footer-names">
            {couple.groom} <span>&amp;</span> {couple.bride}
          </p>
          <p className="footer-date">{fullDate(events[0].start)}</p>
        </Reveal>
      </footer>
    </>
  );
}
