import { buildIsoDateTimeFromParts, extractDatePart, extractTimePart } from '@/blog/utils/articleFields';

export const normalizeDate = (value: string) =>
  new Date(value.includes('T') ? value : buildIsoDateTimeFromParts(value, extractTimePart(value) || '09:00'));

export const formatDate = (value: string, locale = 'pt-PT') =>
  new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(normalizeDate(value));

export const formatTime = (value: string, locale = 'pt-PT') =>
  new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(normalizeDate(value));

export const toIsoDateTime = (value: string, hour = 9) => {
  if (value.includes('T')) return value;

  const datePart = extractDatePart(value);
  const timePart = extractTimePart(value) || `${`${hour}`.padStart(2, '0')}:00`;

  return buildIsoDateTimeFromParts(datePart, timePart);
};
