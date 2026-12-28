# Pure Sky: Airline Waste Dashboard

[![Tests](https://github.com/LeenEhsan/ai-airline-waste-dashboard/actions/workflows/tests.yml/badge.svg)](https://github.com/LeenEhsan/ai-airline-waste-dashboard/actions/workflows/tests.yml)

A dashboard concept for tracking in-flight and airport waste, comparing flights, and monitoring smart recycling bins.

Built by a team at a hackathon. I was responsible for the frontend and the UI/UX design, starting from [the first screens in Figma](https://www.figma.com/design/yTrupQkiiEimwRld43tub4/PureSky-%E2%80%94-Initial-UI-UX-Design).

![Pure Sky dashboard](docs/dashboard.png)

## Features

- **Overview:** total waste, recycling rate, material breakdown and a circular impact score, with filters by city, airport, flight and date
- **Flight analytics:** compare waste and recycling across flights
- **Smart bins:** capacity, connection status and alerts for each bin, with search and filters
- **Insights:** example recommendations linked to the charts

| Flight analytics | Smart bins |
|---|---|
| ![Flight analytics](docs/flights.png) | ![Smart bins](docs/bins.png) |

## Tech stack

Next.js, React, TypeScript, Tailwind CSS, Radix UI and Recharts. The interface was built with the help of [v0](https://v0.app).

## Run locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Tests

```bash
npm test
npm run typecheck
```

The tests cover the sample data generators and the circular impact score. They run on GitHub for every push, together with a production build.

## Project status

This repository contains the frontend prototype. All flights, bins, figures and insights are sample data defined in `lib/dashboard-data.ts`.

**Next steps:** connect a backend API and add image-based waste classification.

See [CHANGELOG.md](CHANGELOG.md) for recent changes.
