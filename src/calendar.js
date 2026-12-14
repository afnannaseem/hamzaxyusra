import { couple } from './data.js';

const stamp = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s) => s.replace(/([,;\\])/g, '\\$1');

function details(event) {
  return {
    title: `${event.name} of ${couple.groom} & ${couple.bride}`,
    location: `${event.venue}, ${event.address}`,
  };
}

// .ics file — opens straight into Apple Calendar on iPhone, and into Outlook on desktop.
export function downloadIcs(event) {
  const { title, location } = details(event);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nikkah Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(event.start)}-${couple.groom}-${couple.bride}@nikkah`.toLowerCase(),
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(event.start)}`,
    `DTEND:${stamp(event.end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.name.toLowerCase()}-${couple.groom}-${couple.bride}.ics`.toLowerCase();
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function googleCalendarUrl(event) {
  const { title, location } = details(event);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
