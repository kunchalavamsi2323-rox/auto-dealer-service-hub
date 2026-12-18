# Project Report — AutoCare Delhi Responsive Vehicle Service Hub

## 1. Project overview

AutoCare Delhi is a responsive React web application concept for a fictional two-wheeler dealership group. It addresses the need for a faster, mobile-friendly way for vehicle owners to review vehicle information, request servicing and track maintenance history. A separate advisor-facing screen provides an overview of submitted appointment requests.

## 2. Objectives

- Build a component-based React front end with client-side routing.
- Connect the UI to a realistic mock REST API.
- Provide six wireframed and implemented screens.
- Support search, filtering, sorting and pagination.
- Validate a multi-step booking form and communicate errors accessibly.
- Provide responsive layouts and baseline WCAG-oriented interaction patterns.
- Add automated component tests, a production build and deployment instructions.
- Include route-level lazy loading and a basic PWA shell.

## 3. Technology stack

React, Vite, React Router, React Context, JSON Server, Vitest, React Testing Library, CSS, Web App Manifest and Service Worker.

## 4. Screens and workflows

1. **Home / Overview:** summary metrics, garage cards and upcoming maintenance.
2. **Vehicle listing:** search by model/registration, filter by type, sort by name/year, and paginate.
3. **Vehicle detail:** vehicle attributes and service timeline.
4. **Booking:** three steps—vehicle and centre, date and time, then review and submit.
5. **Profile:** customer contact detail presentation and session-level display update.
6. **Advisor view:** request metrics and searchable, filterable, sortable appointment queue.

Low-fidelity layouts are supplied in `wireframes/wireframes.md`.

## 5. Data and edge cases

The mock database includes several vehicles, service history, service centres and users. It intentionally includes an empty appointment collection, a missing image, a null image, a long vehicle title, a long customer display name, and a service record with blank notes. The UI includes empty, loading, API error and missing-image fallbacks.

## 6. Component and state design

Reusable elements such as the navigation layout, page title, statistics, status label, vehicle image fallback, empty state, loading state and error state are shared across screens. React Context stores API data and request state because the app has a small number of screens with overlapping data needs. Local component state manages transient interactions such as search terms, sort order, filters, current page and booking form steps.

## 7. Accessibility and responsive design

The application uses semantic headings, navigation and main landmarks, associated form labels, inline error messages with alert semantics, a status region for loading/success, keyboard-visible focus indicators, table headers, text alternatives for unavailable images and a reduced-motion media query. The layout changes from a desktop sidebar to a mobile bottom navigation. A manual keyboard and screen-reader review plus an automated Lighthouse audit are required before final acceptance.

## 8. Testing and quality assurance

Vitest and React Testing Library cover reusable UI states and booking form required-field validation. Execute `npm test` and `npm run build` in the target environment and attach the unedited terminal output. Lighthouse mobile Performance and Accessibility scores must be measured on the deployed app; the target is 90 or above for each. No score is asserted in this report because it depends on the deployed API, network, browser and hosting environment.

## 9. Deployment

The project is configured for a Vite static build and includes instructions for GitHub, Vercel and Netlify. The mock API must be hosted separately for a public deployment; a browser cannot access the developer's local JSON Server. Set `VITE_API_URL` to the hosted API base URL before building.

## 10. Known limitations and future work

The current implementation is a demo, not a production dealership platform. It does not provide real authentication/role permissions, secure admin access, live slot inventory, online payment, notifications, appointment cancellation/rescheduling, server-side validation or offline booking queue. Future work should add a secured backend, user identity provider, role-based authorization, API validation, real appointment availability, notification integration, and end-to-end tests.

## 11. Conclusion

The project demonstrates a modular, responsive vehicle service booking and history interface with mock API integration, common data states, accessible form validation, tests, route-level code splitting and basic PWA support. Final acceptance requires running the automated checks, deploying the app with a reachable API, testing on real mobile viewports and recording Lighthouse results.
