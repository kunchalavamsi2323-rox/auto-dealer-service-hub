# AutoCare Delhi — Vehicle Service Hub

A responsive React front end for a fictional Delhi two-wheeler dealership group. Customers can review registered vehicles, inspect service records, and submit service requests. Service advisors get an appointment-request overview.

## Features mapped to the assignment

| Requirement | Implementation |
|---|---|
| Six screens and wireframes | Overview, vehicle listing, vehicle detail, multi-step booking, profile, advisor dashboard; see `wireframes/wireframes.md`. |
| React, reusable UI, routing | React + Vite; shared layout/UI components; React Router routes are lazy-loaded. |
| State management | React Context holds fetched API data, loading/error state, and the demo session user. |
| Mock REST API | JSON Server with vehicles, services, dealers, users and appointments in `db.json`. |
| Realistic edge cases | Empty appointments, missing/null image, long vehicle/customer names, no service notes, unknown/fallback values. |
| Search/filter/sort/pagination | Vehicle listing has search, type filter, sorting and page controls; history and advisor list have search/filter/sort. |
| Multi-step validated form | Vehicle/centre, date/time, review; inline errors use `role="alert"`; date cannot be in the past. |
| Responsive and accessible | Mobile bottom navigation, semantic landmarks, labels, keyboard focus indicators, table headings, status/empty/loading/error announcements, reduced-motion support. |
| Tests | Vitest + React Testing Library tests for shared UI and required booking-field validation. |
| Deploy | Vercel and Netlify instructions below. |
| PWA / performance | Web app manifest, service worker shell cache, lazy-loaded route modules, lazy vehicle images. |

## Requirements

- Node.js 20 or later (recommended)
- npm 10 or later

## Run locally

Open a terminal in this folder and run:

```bash
npm install
```

Start the mock REST API in terminal 1:

```bash
npm run api
```

The API is available at `http://localhost:3001`.

Start React/Vite in terminal 2:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Keep both terminals running. The default demo customer is Aarav Sharma (`u1`). The advisor page is a demo view, not a secured production admin area.

## Mock API endpoints

- `GET /vehicles`
- `GET /services`
- `GET /dealers`
- `GET /users`
- `GET /appointments`
- `POST /appointments`

The API base URL defaults to `http://localhost:3001`. To use a hosted mock API, set `VITE_API_URL` to its base URL (no trailing slash), then rebuild.

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

`npm run test:coverage` is also available. Tests are source-level checks; run them in the target Node/npm environment and attach the actual terminal output to your submission. Do not report a test as passing unless the command has completed successfully.

## Deployment

### Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_API_URL` in Environment Variables if you host the JSON Server API separately. A local `localhost:3001` API will not be reachable by public visitors.
5. Deploy. Add a rewrite so React Router deep links resolve to `index.html` if your Vercel configuration needs it.

### Netlify

1. Import the GitHub repository in Netlify.
2. Build command: `npm run build`; publish directory: `dist`.
3. Add `VITE_API_URL` for a publicly reachable mock API.
4. The included `public/_redirects` sends client-side routes to `index.html`.
5. Deploy and test `/vehicles/v1` and `/booking` directly in a fresh browser tab.

## GitHub upload

Create a new empty GitHub repository named `auto-dealer-service-hub`. In this project folder:

```bash
git init
git add .
git commit -m "Build AutoCare Delhi service booking app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/auto-dealer-service-hub.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Never commit API keys or private credentials.

## Accessibility and quality checklist

- [ ] Complete all flows using keyboard only (Tab, Shift+Tab, Enter, Space).
- [ ] Confirm focus ring is visible and navigation landmarks are announced by a screen reader.
- [ ] Check mobile layout at 320px, 375px, 768px and desktop widths.
- [ ] Test missing image, empty history, empty appointment list, long names and API-offline error state.
- [ ] Run `npm test` and `npm run build`; capture actual output.
- [ ] Deploy and run Lighthouse in Chrome DevTools on the deployed mobile URL.
- [ ] Target Performance ≥90 and Accessibility ≥90. Optimise based on the real audit; do not claim a score before measuring.
- [ ] Confirm no console errors and verify all links/deep routes after deployment.

## Screenshots for README/submission

Capture the deployed or local app screens and save them under `screenshots/` using these names:

- `01-home.png`
- `02-vehicles.png`
- `03-vehicle-detail.png`
- `04-booking.png`
- `05-profile.png`
- `06-advisor.png`

The source package includes low-fidelity wireframes, but screenshots and a live deployment must be captured from your own running/deployed environment.

## Architecture explanation (viva)

- `src/main.jsx`: app entry, route declarations and lazy page imports.
- `src/context/AppContext.jsx`: one shared data source for API responses, loading/error state and demo user. Context is suitable here because the app is modest in size and most screens consume the same server data; Redux Toolkit would add ceremony without a clear benefit at this scale.
- `src/services/api.js`: isolates HTTP calls so the UI does not know endpoint details.
- `src/components/`: shared layout, status, empty, loading, error, image fallback and page-title components.
- `src/pages/`: feature-level screens. Search, filters and pagination are local UI state; shared API data is in Context.
- `db.json`: realistic mock data. JSON Server persists appointment POST requests to this file when running locally.
- `public/sw.js` and `manifest.webmanifest`: basic installable PWA shell/offline fallback. The REST API still requires connectivity; booking while offline is not queued.

## Important demo limitations

This is a front-end internship project with a mock API. Authentication, authorization, real slot availability, payment, SMS/email notifications, persistent profile editing, appointment status updates, production security and a hosted API are not implemented. Do not use real customer personal information. The advisor screen is not access-controlled and must not be treated as a real admin system.
