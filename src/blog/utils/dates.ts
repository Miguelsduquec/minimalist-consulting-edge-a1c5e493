export const normalizeDate = (value: string) => new Date(value);

export const formatDate = (value: string, locale = 'pt-PT') =>
  new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(normalizeDate(value));

export const toIsoDateTime = (value: string, hour = 9) => {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, hour, 0, 0);
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absoluteOffset = Math.abs(offsetMinutes);
  const hours = `${Math.floor(absoluteOffset / 60)}`.padStart(2, '0');
  const minutes = `${absoluteOffset % 60}`.padStart(2, '0');

  return `${value}T${`${hour}`.padStart(2, '0')}:00:00${sign}${hours}:${minutes}`;
};
