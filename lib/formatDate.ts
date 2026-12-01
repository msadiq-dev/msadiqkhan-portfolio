const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatDmyDate(value: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return value;

  const day = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const year = match[3];

  const monthName = MONTHS[monthIndex];
  if (!monthName || Number.isNaN(day) || day < 1 || day > 31) {
    return value;
  }

  return `${day} ${monthName} ${year}`;
}

export function formatDmyPeriod(period: string): string {
  const parts = period.split(" to ");
  if (parts.length !== 2) return period;
  return `${formatDmyDate(parts[0])} – ${formatDmyDate(parts[1])}`;
}
