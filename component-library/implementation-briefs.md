# Component implementation briefs
Source: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ and https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ (search excerpts, 2026-12-10). Ordinary site navigation is links, not application menu/menubar roles. Prefer native semantics; do not claim accessibility based on pattern names alone.
| ID | Component | Essential behavior | Evidence |
|---|---|---|---|
| K001 | Header/disclosure nav | keyboard toggle, Escape, reachable links, semantic nav | local Lab 04 partial |
| K002 | Footer | verified grouped links, readable wrapping, no fake claims | proposal |
| K003 | Pricing | explicit amount and period, no hidden fees, clear eligibility | local Lab 04 fictional pricing |
| K004 | Modal | named dialog, close, keyboard, focus restoration | local Lab 04 partial |
| K005 | FAQ | question headings, native disclosure where possible | proposal |
| K006 | Search filter | accessible label, reset, empty state, stable query | proposal |
| K007 | Dashboard | task-first summary, loading/empty/error, units | proposal |
| K008 | Result share | preview before download, fallback, privacy | Lab 02 local |
| K009 | Booking selector | service, location, time, real availability and cancellation | proposal |
| K010 | Language picker | explicit locale, equivalent route, state retention | proposal |
| K011 | Sticky action | does not cover content/focus; real destination | proposal |
| K012 | Responsive hero | task before promotion, image crop, meaningful text | Lab 01 partial |
Avoid copying whole branded implementations. Adapt semantic tokens, density, typography and states to actual project. Test source order, 200% zoom, focus, long strings, slow network, touch and screen readers.