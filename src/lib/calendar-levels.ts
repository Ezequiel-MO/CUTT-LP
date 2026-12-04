// Colour of each month (1-12) of a city calendar ("Events that affect your event"), computed the same way as components/destination/DestinationCalendar.astro,
// so other pages (the Spain page, "When to come") can show it without copying any data. Keep the two in step if the rule changes.
export type Level = 'green' | 'orange' | 'red';

interface CalEvent {
  month?: number;
  alsoMonths?: number[];
  type?: string;
  affects?: string[];
  intensity?: 'Very high' | 'High' | 'Medium' | 'Low';
  tbcMonths?: number[];
}
interface Calendar {
  monthLevels?: Record<string, Level>;
  seasons?: ('low' | 'mid' | 'high')[];
  events: CalEvent[];
}

const RANK = { 'Very high': 3, High: 2, Medium: 1, Low: 0 } as const;
const SEASON_RANK = { high: 3, mid: 2, low: 0 } as const;

export function monthLevelsOf(cal: Calendar): Level[] {
  const items = cal.events
    .filter((e) => !(e.type === 'festival' && !e.affects?.length))
    .filter((e) => !e.tbcMonths?.length)
    .flatMap((e) => [e, ...(e.alsoMonths ?? []).map((m) => ({ ...e, month: m }))]);
  return Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const forced = cal.monthLevels?.[String(month)];
    if (forced) return forced;
    const season = cal.seasons?.length === 12 ? SEASON_RANK[cal.seasons[i]] : -1;
    const top = Math.max(-1, season, ...items.filter((e) => e.month === month).map((e) => (e.intensity ? RANK[e.intensity] : -1)));
    return top >= 3 ? 'red' : top === 2 ? 'orange' : 'green';
  });
}
