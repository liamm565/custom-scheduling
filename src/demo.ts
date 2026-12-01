import { calendarReady } from './calendarLink.ts';
import { bestDay, type Schedule } from './schedule.ts';

const schedule: Schedule = {
  path: '/book/sample-shop',
  services: [
    { name: 'Porch paint', price: 80 },
    { name: 'Rail check', price: 40 },
  ],
  team: ['Alex', 'Jordan'],
  days: [
    { day: 'Monday', openSlots: 0 },
    { day: 'Tuesday', openSlots: 3 },
    { day: 'Wednesday', openSlots: 1 },
  ],
};

console.log(`page: ${schedule.path}`);
console.log(`services: ${schedule.services.map((item) => `${item.name} ${item.price}`).join(', ')}`);
console.log(`team: ${schedule.team.join(', ')}`);
console.log(`best day: ${bestDay(schedule.days)}`);
console.log(`calendar ready: ${calendarReady({ needed: true, connected: true })}`);
console.log(`calendar missing: ${calendarReady({ needed: true, connected: false })}`);
