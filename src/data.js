// Every detail of the invitation lives here.

export const couple = {
  groom: 'Hamza',
  bride: 'Yusra',
};

// The time zone the ceremony happens in. Dates below are shown in this zone for every guest.
export const timeZone = 'Asia/Karachi';

// Background music. Put your audio file at public/music/song.mp3 (or change the path).
export const music = '/music/song.mp3';
// Second to start the song from. It also loops back to this point, so the intro never plays.
export const musicStart = 47.5;

export const families = {
  groom: {
    label: "Groom's Family",
    relation: 'Son of',
    parents: 'Mr. & Mrs. Mohammad Naseem',
  },
  bride: {
    label: "Bride's Family",
    relation: 'Daughter of',
    parents: 'Mr. & Mrs. Faheem Awan',
  },
};

export const events = [
  {
    // Date and time use the venue's local time (Pakistan, UTC+5).
    name: 'Nikkah',
    arabic: 'نِكاح',
    start: '2026-12-26T13:00:00+05:00',
    timeNote: 'Nikkah at 1:00 PM · Lunch to follow',
    venue: 'Hailey College of Commerce',
    address: 'Punjab University, Lahore',
    mapUrl: 'https://maps.app.goo.gl/13rQYG18GzqYHQxQA',
  },
];

// RSVP over WhatsApp. Use the full number with country code and no "+" or spaces (e.g. 923001234567).
// Leave empty ('') to hide the RSVP button.
export const rsvp = {
  whatsapp: '',
  by: 'Kindly confirm by 20 December 2026',
};

export const message =
  'With the blessings of Allah and the duas of our elders, we request the honour of your presence as we begin our journey together.';
