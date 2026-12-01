# Custom scheduling

A booking schedule with a public path. On it you set services and their prices, who can take the work, and how open each day is. The day with the most open slots is the best match for those services. A service can require a calendar link. The sample stores that as a flag.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses a made-up shop path, two services, and three days.

You should see the sample path, both prices, the team, Tuesday as the best day, and the calendar flag true only when it is connected.

## Files

- `src/schedule.ts` — services, team, and the day with the most open slots.
- `src/calendarLink.ts` — whether a required calendar link is connected.
- `src/demo.ts` — runs that pass.
