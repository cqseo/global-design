# Component state matrix
References: https://www.w3.org/WAI/ARIA/apg/patterns/ and https://design-system.service.gov.uk/components/ (read 2026-12-10). GOV.UK offers implementation guidance and code examples; do not copy its branding. ARIA patterns describe semantic/keyboard behavior; prefer native HTML when sufficient.
| Component | Critical states | Test |
|---|---|---|
| Header/nav | current, expanded, closed, long locale | tab, escape where applicable, no focus trap |
| Footer | link groups, legal links, long locale | links reachable, no overflow |
| Pricing | selected plan, unavailable, loading | billing interval and total visible; no fake discounts |
| Form | empty, invalid, submitting, success, failure | label, error association, preserve values |
| Dialog | open/closed, confirmation, failure | focus entry/return, escape, reachable close |
| Tabs | selected, focus, panel loading | expected keyboard behavior and panel labels |
| Dashboard | no data, loading, partial, error | clear first task, retry and no fake numbers |
| Share | preview, exporting, failure, downloaded | verify bytes, privacy, fallback |
| Menu | expanded, selected, disabled | keyboard and touch, no hover-only functions |
| Calendar | today, selected, disabled, month change | date semantics, local date/time, keyboard |
Choose state coverage according to product and actual semantics. Never claim full accessibility based on checklist alone. Add manual screen-reader and user testing.
