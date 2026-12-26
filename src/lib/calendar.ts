import { WORKSHOP } from '../data/workshop';

/**
 * The workshop as one all-day event, because its hours are not known yet. The
 * UID stays the same when they are, so a new download replaces the old event.
 */
const TITLE = `${WORKSHOP.title} (ETH Zürich for CSCS)`;
const UID = 'nontech-2027@eth-cscs-fs27';

const compact = (iso: string): string => iso.replace(/-/g, '');

/** The end of an all-day event is the day after it. */
function nextDay(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

const start = compact(WORKSHOP.dateISO);
const end = compact(nextDay(WORKSHOP.dateISO));

export function buildICS(): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  // RFC 5545 requires CRLF line endings.
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${WORKSHOP.title}//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${UID}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${TITLE}`,
    `DESCRIPTION:${WORKSHOP.url}`,
    `URL:${WORKSHOP.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadICS(): void {
  const url = URL.createObjectURL(new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `ai-for-non-technical-people-${WORKSHOP.dateISO}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: TITLE,
  dates: `${start}/${end}`,
  details: WORKSHOP.url,
}).toString()}`;
