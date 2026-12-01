# Custom scheduling

A booking page with services and prices, the people who can take the work, and how many open slots each day has. The best day is whichever open day has the most slots. If a service needs a calendar, this sample only stores connected or not. It does not call Google. Booking a slot checks that the time is still open and writes the booking in the same database transaction, so two customers cannot take it at once.

Part of [Little Works](https://little-works.com).

Node 22+. `npm run demo`.

The run prints `/book/sample-shop`, Porch paint at 80, Rail check at 40, Alex and Jordan, Tuesday, then `calendar ready: true` and `calendar missing: false`.

`src/schedule.ts` is the page and the day pick. `src/calendarLink.ts` is the flag. `src/demo.ts` prints it.
