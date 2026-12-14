import Ornament from './Ornament.jsx';
import { Garland } from './Floral.jsx';
import { couple, events } from '../data.js';
import { day, month, weekday, year } from '../format.js';

const nikkah = events[0];

// Entrance runs once the envelope hands off (see .is-open in styles.css).
// Names lead; the Bismillah and ornament fade with them; supporting lines follow on shrinking gaps.
export default function Hero() {
  return (
    <section className="hero">
      <div className="arch">
        <Garland className="arch-crown enter enter-fade" />
        <div className="arch-inner">
          <p className="bismillah enter enter-fade" lang="ar" dir="rtl">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="bismillah-en enter enter-fade">In the name of Allah, the Most Gracious, the Most Merciful</p>

          <p className="hero-kicker enter" style={{ '--d': '140ms' }}>
            The Nikkah of
          </p>

          <h1 className="names enter enter-lead">
            <span>{couple.groom}</span>
            <span className="names-amp">&amp;</span>
            <span>{couple.bride}</span>
          </h1>

          <Ornament className="enter enter-fade" />

          <div className="hero-date enter" style={{ '--d': '260ms' }}>
            <span>{weekday(nikkah.start)}</span>
            <span className="hero-day">{day(nikkah.start)}</span>
            <span>{month(nikkah.start)}</span>
            <span className="hero-year">{year(nikkah.start)}</span>
          </div>
        </div>
      </div>

      <a href="#invite" className="scroll-cue enter enter-fade" style={{ '--d': '700ms' }}>
        <span>Scroll</span>
        <i aria-hidden />
      </a>
    </section>
  );
}
