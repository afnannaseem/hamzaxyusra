import Ornament from './Ornament.jsx';
import { Garland } from './Floral.jsx';
import { couple, events, families } from '../data.js';
import { day, month, weekday, year } from '../format.js';

const nikkah = events[0];

// Entrance runs once the envelope hands off (see .is-open in styles.css).
// Names lead; the hosting line and ornament fade with them; supporting lines follow on shrinking gaps.
export default function Hero() {
  return (
    <section className="hero">
      <div className="arch">
        <Garland className="arch-crown enter enter-fade" />
        <div className="arch-inner">
          <p className="hero-blessing enter enter-fade">With the blessings of Allah</p>
          <p className="hero-hosts enter enter-fade">{families.groom.parents}</p>
          <p className="hero-kicker enter" style={{ '--d': '140ms' }}>
            request the pleasure of your company
            <br />
            at the Nikkah of their son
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
    </section>
  );
}
