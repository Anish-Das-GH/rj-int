export const EDMONTON_TIMEZONE = 'America/Edmonton';

const INTERVAL_OFFSET_MS = {
  '+1 hour': 1 * 60 * 60 * 1000,
  '+2 hours': 2 * 60 * 60 * 1000,
  '+4 hours': 4 * 60 * 60 * 1000,
  Tomorrow: 24 * 60 * 60 * 1000,
  '+2 days': 2 * 24 * 60 * 60 * 1000,
  '+1 week': 7 * 24 * 60 * 60 * 1000,
};

/**
 * Formats a Date into DD-MM-YYYY in America/Edmonton timezone.
 */
export function formatDateDDMMYYYYInEdmonton(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: EDMONTON_TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(date);

  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  return `${day}-${month}-${year}`;
}

/**
 * Formats a Date into 12-hour "hh:mm AM/PM" in America/Edmonton timezone.
 */
export function formatTime12HourInEdmonton(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: EDMONTON_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const dayPeriod = (
    parts.find((p) => p.type === 'dayPeriod')?.value ?? 'AM'
  ).toUpperCase();

  return `${hour}:${minute} ${dayPeriod}`;
}

/**
 * Computes { date: "DD-MM-YYYY", time: "hh:mm AM/PM" } in America/Edmonton
 * for the given follow-up interval.
 */
export function computeFollowUpFromInterval(interval, baseDate = new Date()) {
  const offset = INTERVAL_OFFSET_MS[interval];
  if (!offset) {
    return null;
  }
  const target = new Date(baseDate.getTime() + offset);
  return {
    date: formatDateDDMMYYYYInEdmonton(target),
    time: formatTime12HourInEdmonton(target),
  };
}

/**
 * Converts "DD-MM-YYYY" to ISO "YYYY-MM-DD" for native <input type="date">.
 */
export function ddmmyyyyToIso(value) {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec((value || '').trim());
  if (!match) return '';
  const [, dd, mm, yyyy] = match;
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Converts ISO "YYYY-MM-DD" to "DD-MM-YYYY".
 */
export function isoToDdmmyyyy(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || '').trim());
  if (!match) return '';
  const [, yyyy, mm, dd] = match;
  return `${dd}-${mm}-${yyyy}`;
}

/**
 * Converts "hh:mm AM/PM" to 24-hour "HH:MM" for native <input type="time">.
 */
export function time12To24(value) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((value || '').trim());
  if (!match) return '';
  let hour = parseInt(match[1], 10);
  const minute = match[2];
  const period = match[3].toUpperCase();
  if (period === 'PM' && hour < 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  return `${String(hour).padStart(2, '0')}:${minute}`;
}

/**
 * Converts 24-hour "HH:MM" to 12-hour "hh:mm AM/PM".
 */
export function time24To12(value) {
  const match = /^(\d{2}):(\d{2})$/.exec((value || '').trim());
  if (!match) return '';
  let hour = parseInt(match[1], 10);
  const minute = match[2];
  const period = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${String(hour).padStart(2, '0')}:${minute} ${period}`;
}
