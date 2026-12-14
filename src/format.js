import { timeZone } from './data.js';

const fmt = (opts) => new Intl.DateTimeFormat('en-GB', { timeZone, ...opts });

export const weekday = (d) => fmt({ weekday: 'long' }).format(new Date(d));
export const day = (d) => fmt({ day: 'numeric' }).format(new Date(d));
export const month = (d) => fmt({ month: 'long' }).format(new Date(d));
export const year = (d) => fmt({ year: 'numeric' }).format(new Date(d));
export const fullDate = (d) => fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d));
export const time = (d) =>
  new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date(d));
