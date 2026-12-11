# A01 live visual review — 2026-12-11
Actual public browser evidence: [capture inventory](aurelia-live-evidence.json). The image files are project-local temporary evidence, not distributed in this public repo. The previous [source audit](aurelia-redesign-regression.md) remains historical evidence but is not authoritative for live visuals. Public appearance differs from the earlier WordPress theme CSS; cause (draft, cache or later edit) not verified. Use actual public render as source of truth. 
## Incumbent visual findings
- High: reception rendering dominates opening, dark overlay suppresses wood and lighting. Isolated giant italic word and all-caps eyebrow add generic spa styling rather than communicating a treatment. Test smaller single-style headline naming service/location; test image separate from text, with natural color. Do not remove accurate rendering caption.
- High: desktop full page uses four similarly framed cards; massage and head spa are illustrated by bottles and towels, facial by product still life. Foot-spa rendering reused for head-spa feature. These are not equivalent visual evidence of treatment. Require service-specific imagery; show authentic existing assets where authorized, or clearly label illustrative material. 
- Medium: mobile hero occupies most of first viewport; both actions visible, but menu and treatment selection below fold. Test shorter hero and directly reachable treatment categories; do not sacrifice booking visibility.
- Medium: similar split blocks and restrained brown/cream palette repeat without varying page narrative. Preserve recognizable logo and premises materials; derive a coherent visual rhythm from actual care journey instead of imposing a generic new palette.
## Comparative observations
### royal
https://royaldayspafl.com/
Desktop category navigation and separate language/booking controls; mobile logo, navigation trigger and booking/message actions. Gray hero background on both captures.
Limit: Video or background did not appear during capture; do not infer it is permanently broken or treat image area as complete design.

### wixom
https://wixomspa.com/
Actual treatment scene is a direct cue to service; large serif overlay and two clear actions. A white default-looking title/address header with magenta title visually conflicts with the dark warm hero. Mobile close crop obscures much of treatment context.
Limit: First viewport only; mobile HTTP 304 in browser capture; no navigation/booking checks, not a quality-approved example.

### woodhouse
https://www.woodhousespas.com/
Campaign photography displays branded gift-card box on dark blue and gold props, with restrained dark-blue brand navigation and visible gift/book controls. Cookie consent overlays lower viewport; desktop left campaign text not rendered in captured frame.
Limit: Consent and animation/loading state unresolved. Product-specific campaign, not representative of treatment page.

### aman
https://www.aman.com/wellness
Centered wordmark, low-density navigation, relatively modest centered serif wellness title and readable restrained copy; large lower blank area in captured frame.
Limit: Mobile first attempt timed out. No claim blank area is intentional or fully loaded.
## Two concrete composition hypotheses (not built)
A — Arrival: retain actual logo, use a light header with immediate booking and service access. Short heading and context above a wide reception rendering presented without dark overlay; display caption; compact service directory with clear text labels below/alongside on desktop and immediately after intro on mobile. Do not use an unverified room image as evidence of an actual treatment.
B — Care: service-first opening: treatment choices and concise outcome-neutral descriptions with one accurate, authorized treatment image as focal point; show the location/architecture in a separate section. No repeated still-life card row. Mobile puts selection and book link before secondary content.
Both preserve service destinations, booking, contact info and business facts. Compare at 1440 and 390 only after asset provenance and image relevance checked. No new candidate rendered yet; no direction approved. 
## Gate
Baseline visual capture exists, but original functional routes/booking/SEO/analytics baseline remains incomplete. One comparator has both viewports inspected without obvious blocking overlay, other three partial. Three complete references are not established. Do not count partial captures as complete visual evidence or E3 flow audits. No production change.


Follow-up: two working homepage design candidates and a corrective render iteration were completed. See [Aurelia prototype v2](aurelia-prototype-v2.md). Existing booking route is a phone appointment inquiry. No independent visual acceptance.
