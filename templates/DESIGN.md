# Project DESIGN.md template
- Project / version / date / owner:
- Audience / locale / language / device:
- User jobs / primary conversion / secondary actions:
- Evidence and constraints:
- Visual thesis (one sentence):
- Primary style / complementary style / explicitly rejected style:
- Reference cases (URL, observed feature, transferable principle, not copied):
- Brand personality (3 attributes and 3 anti-attributes):
## Foundations
Define semantic colors (surface, text, muted, border, accent, focus, success, error) with light/dark and contrast checks. Define font families with licenses, fallbacks, display/body/UI/mono roles, size, weight, line-height and locale glyph coverage.
Define spacing scale, content max width, grid, breakpoints, radius, shadow, borders and motion tokens. Avoid arbitrary values.
## Pages and components
For each page: user job, above-fold proof, reading order, CTA, section purpose, mobile changes. Define buttons, fields, links, nav, dialog, tabs, cards only when justified; include hover/focus/disabled/loading/empty/error/success.
## Assets
Specify subject, composition, crop per breakpoint, authenticity, rights, alt text, format, compression and loading. Do not use third-party logos/photos without permission.
## Acceptance
List screenshots, critical flows, accessibility, performance, localization, SEO/integration regression tests and unresolved items.

## Decision and implementation

Name the first useful result. Show two small studies using the same facts and task, including the first action, focus, order and image paths. Recommend one and describe the trade-off and reversal condition. List any assumptions, facts that need confirmation and capabilities unavailable here.

| State | Visitor question | Visible subject and source | Action and result | Implementation and cost | Mobile, keyboard and motion fallback | Observable test |
| --- | --- | --- | --- | --- | --- | --- |
| Replace with each required state | | | | | | |

Use the actual page type from the workflow. All essential modules must have real content or an honest limitation. For an upgrade list unchanged routes, metadata, templates, form destinations and event names. Link baseline, revised views, flow log and recovery test.

## Decision history

For each substantial correction record scope, revision, viewport, defect, consequence, changed decision, recheck and remaining gaps. Store explicit feedback separately from inferred preferences. State where a different choice would be better. Keep customer evidence private.

## Reference decisions

For each adopted idea, record the discovery URL, original page, evidence available at desktop and mobile sizes, one design decision, its local use, what to omit and the observable test. For the last section include the preceding proof, the action and the state after it. Do not count gallery thumbnails as observed sites.
