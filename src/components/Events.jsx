import Reveal from './Reveal.jsx';
import Countdown from './Countdown.jsx';
import { events } from '../data.js';
import { fullDate, time } from '../format.js';
import { downloadIcs, googleCalendarUrl } from '../calendar.js';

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
                <button type="button" className="btn btn-outline" onClick={() => downloadIcs(e)}>
                  <CalendarIcon />
                  Add to Calendar
                </button>
              </div>
              <a className="event-google" href={googleCalendarUrl(e)} target="_blank" rel="noreferrer">
                or add to Google Calendar
              </a>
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

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}
