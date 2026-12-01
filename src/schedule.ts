/**
 * A booking page is services with prices, people who can take the work,
 * and how many open slots each day has.
 */

export type Service = {
  name: string;
  price: number;
};

export type DayLoad = {
  day: string;
  openSlots: number;
};

export type Schedule = {
  path: string;
  services: Service[];
  team: string[];
  days: DayLoad[];
};

export function bestDay(days: DayLoad[]): string | null {
  const open = days.filter((day) => day.openSlots > 0);
  open.sort((a, b) => b.openSlots - a.openSlots || a.day.localeCompare(b.day));
  return open[0]?.day ?? null;
}
