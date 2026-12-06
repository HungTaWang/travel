<div align="center">
  <h1>Travel Atlas</h1>
  <p>A static travel itinerary planner organizing regional trips, daily schedules, interactive maps, and route validation in one place.</p>

  <p>
    <a href="https://github.com/HungTaWang/travel/actions/workflows/ci.yml">
      <img src="https://github.com/HungTaWang/travel/actions/workflows/ci.yml/badge.svg" alt="CI" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" />
    </a>
    <a href="https://hungtawang.github.io/travel/">
      <img src="https://img.shields.io/badge/demo-live-brightgreen.svg" alt="Live Demo" />
    </a>
  </p>

  <p>
    <a href="https://hungtawang.github.io/travel/">Live Demo</a>
    &middot;
    <a href="#quick-start">Quick Start</a>
    &middot;
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

## Features

- **Region-Based Catalog** — Groups published and planning itineraries across Taiwan, Japan, and South Korea with hash-based routing (`#/` and `#/region/<id>`).
- **Daily Schedule & Overview Matrix** — Displays trip summary cards, full-trip slot tables, and day-by-day activity breakdowns.
- **Interactive Maps** — Supports Leaflet route maps and embedded Google Maps directions per itinerary.
- **Automated Itinerary Validation** — Checks trip IDs, regions, day schemas, orphan files, and local cover image paths before every commit or CI run.
- **Zero-Build Deployment** — Runs directly from static HTML, CSS, and JavaScript files with no bundler required.

## Quick Start

### Prerequisites

- Any modern web browser (to view the site)
- Node.js 22+ (see `.nvmrc`, required only for linting, formatting, and itinerary validation)

### Run Locally

```bash
git clone https://github.com/HungTaWang/travel.git
cd travel

# Serve static files locally (Python or Node)
npx --yes serve .
```

Or open `index.html` directly in a browser.

To run formatting, linting, and itinerary checks:

```bash
npm ci
npm run check
```

## Usage

### Add a New Trip

1. Copy `trips/_template.js` to `trips/<region>/<trip-id>.js` (for example, `trips/japan/kyoto-autumn-5d.js`).
2. Fill in the trip fields (`id` must be unique and `region` must match an entry in `assets/js/catalog.js`). Set `status: 'planning'` for work-in-progress itineraries.
3. Add the file path to `tripFiles` in `assets/js/catalog.js`.
4. Run `npm test` to validate schema fields and local image paths.

### Add a New Region

Add an entry to `regions` in `assets/js/catalog.js`:

```js
{
  id: 'thailand',
  name: '泰國',
  en: 'Thailand',
  icon: 'fa-umbrella-beach',
  blurb: '熱帶海島與夜市',
  cover: 'assets/images/region-thailand.jpg',
}
```

Regions without trips automatically display a planning placeholder card.

### Routes

| URL                                   | View                           |
| ------------------------------------- | ------------------------------ |
| `index.html#/`                        | Home (all regions)             |
| `index.html#/region/korea`            | Home filtered to Korea         |
| `index.html#/trip/busan-family-5d4n`  | Busan 6D5N itinerary           |
| `index.html#/trip/yilan-hualien-3d2n` | Yilan & Hualien 3D2N itinerary |

## Architecture

```mermaid
flowchart LR
    Index["index.html"] --> Catalog["assets/js/catalog.js (regions & tripFiles)"]
    Catalog --> Trips["trips/<region>/<id>.js (TravelAtlas.registerTrip)"]
    Index --> App["assets/js/app.js (Hash Router & Renderer)"]
    Index --> Chat["assets/js/chat.js (AI Assistant UI)"]
    Trips --> App
```

```text
travel/
├── index.html                                  Page shell (navbar, footer, AI chat drawer)
├── assets/
│   ├── css/style.css                           Shared styles
│   ├── js/catalog.js                           Region list and trip file registry
│   ├── js/app.js                               Hash router and page renderer
│   ├── js/chat.js                              AI travel assistant widget
│   └── images/                                 Local cover images
├── trips/
│   ├── _template.js                            Itinerary template
│   ├── japan/                                  Japan itineraries
│   ├── korea/                                  Korea itineraries
│   └── taiwan/                                 Taiwan itineraries
├── .agents/
│   ├── hooks.json                              PostToolUse auto-validation hook
│   ├── rules/trip-schema.md                    Trip object schema specification
│   └── skills/trip-workflow/                   Trip workflow & validate-trips.js
└── .github/workflows/ci.yml                    CI workflow running npm run check
```

## Tech Stack

| Layer                | Technology                                         |
| -------------------- | -------------------------------------------------- |
| Presentation         | HTML5, Tailwind CSS (CDN), Font Awesome 6.4.0      |
| Maps                 | Leaflet 1.9.4, Google Maps Embed                   |
| Application Logic    | Vanilla JavaScript (IIFE / global registry)        |
| Quality & Validation | ESLint 9, Prettier 3, custom Node schema validator |
| CI                   | GitHub Actions                                     |

## Development

All checks are unified under `npm run check`:

| Command                | Description                                                   |
| ---------------------- | ------------------------------------------------------------- |
| `npm run format`       | Format JS, CSS, HTML, JSON, and Markdown files with Prettier  |
| `npm run format:check` | Check formatting without modifying files                      |
| `npm run lint`         | Run ESLint with zero warnings allowed                         |
| `npm test`             | Validate all registered trips, orphan files, and cover images |
| `npm run check`        | Run `format:check`, `lint`, and `test` in sequence            |

## Deployment

GitHub Pages serves the static files directly from the `main` branch. Every push and pull request to `main` runs `.github/workflows/ci.yml` (`npm run check`) to validate formatting, lint rules, and itinerary data.

## License

Licensed under the [MIT License](LICENSE).
