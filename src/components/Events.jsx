import Reveal from './Reveal.jsx';
import Countdown from './Countdown.jsx';
import { Sprig } from './Floral.jsx';
import { events } from '../data.js';
import { fullDate, time } from '../format.js';

export default function Events() {
  return (
    <>
      <section className="section">
        <Reveal className="section-head">
          <p className="label">Counting down to the Nikkah</p>
          <h2 className="section-title">Save the date</h2>
        </Reveal>
        <Reveal>
          <Countdown target={events[0].start} />
        </Reveal>
      </section>

      <section className="section" id="details">
        <Reveal className="section-head">
          <p className="label">When &amp; where</p>
          <h2 className="section-title">The celebration</h2>
        </Reveal>

        {events.map((e) => (
          <Reveal key={e.name} className="event">
            <Sprig className="event-sprig" />
            <Sprig className="event-sprig event-sprig-end" />
            <div className="event-frame">
              <p className="event-ar" lang="ar" dir="rtl">
                {e.arabic}
              </p>
              <h3 className="event-name">{e.name}</h3>

              <dl className="event-info">
                <div>
                  <dt>Date</dt>
                  <dd>{fullDate(e.start)}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{e.timeNote || time(e.start)}</dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>
                    <strong>{e.venue}</strong>
                    <br />
                    {e.address}
                  </dd>
                </div>
              </dl>

              <div className="event-actions">
                <a className="btn btn-solid" href={e.mapUrl} target="_blank" rel="noreferrer">
                  <PinIcon />
                  Open in Maps
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
