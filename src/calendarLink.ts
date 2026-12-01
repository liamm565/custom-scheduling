/**
 * Some services need a calendar connected before they can be offered.
 * This sample only stores that flag. It does not sign in to a calendar provider.
 */

export type CalendarLink = {
  needed: boolean;
  connected: boolean;
};

export function calendarReady(link: CalendarLink): boolean {
  return !link.needed || link.connected;
}
