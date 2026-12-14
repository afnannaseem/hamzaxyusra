// Every detail of the invitation lives here. Replace the placeholder values marked ✎.

export const couple = {
  groom: 'Hamza',
  bride: 'Yusra',
};

// The time zone the ceremony happens in. Dates below are shown in this zone for every guest.
export const timeZone = 'Asia/Karachi';

// Background music. Put your audio file at public/music/song.mp3 (or change the path).
export const music = '/music/song.mp3';
// Second to start the song from. It also loops back to this point, so the intro never plays.
export const musicStart = 15;

export const families = {
  // ✎ Parents' names as they should appear on the card.
  groom: {
    label: "Groom's Family",
    relation: 'Son of',
    parents: 'Mr. & Mrs. Ahmed Khan',
  },
  bride: {
    label: "Bride's Family",
    relation: 'Daughter of',
    parents: 'Mr. & Mrs. Imran Ali',
  },
};

export const events = [
  {
    // ✎ Date and times use the venue's local time.
    name: 'Nikkah',
    arabic: 'نِكاح',
    start: '2027-01-15T19:00:00+05:00',
    end: '2027-01-15T22:00:00+05:00',
    timeNote: 'Nikkah at 7:00 PM · Dinner to follow',
    venue: 'The Grand Marquee',
    address: 'Main Boulevard, Gulberg III, Lahore',
    mapUrl: 'https://maps.google.com/?q=Gulberg+III+Lahore',
  },
];

// ✎ RSVP over WhatsApp. Use the full number with country code and no "+" or spaces (e.g. 923001234567).
// Leave empty ('') to hide the RSVP button.
export const rsvp = {
  whatsapp: '',
  by: 'Kindly confirm by 5 January 2027',
};

export const message =
  'With the blessings of Allah and the duas of our elders, we request the honour of your presence as we begin our journey together.';
