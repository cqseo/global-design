---
name: global-design
description: Research, design, redesign and audit distinctive, culturally appropriate, accessible and conversion-aware websites. Use for art direction, UI/UX, landing pages, tools, commercial sites and visual QA.
---
# Global Design orchestration
## Inputs
Identify user job, audience, language/locale, traffic source, device mix, primary action, business model, existing constraints and content. Mark assumptions; do not invent business facts.
## Routing
1. Read industry-research/playbook.md and cultural-aesthetics/guide.md. Research comparable local products; extract actual patterns rather than national stereotypes.
2. Choose one primary art direction from design-styles/catalog.md, one complementary direction only if justified. Use Hallmark OR frontend-design as primary creative lead; UI/UX Pro Max for systematic decisions; Taste for selective critique; Impeccable for final refinement. See skills/catalog.md; do not blindly load all.
3. Create project DESIGN.md using templates/DESIGN.md. Define visual thesis, type roles, layout, tokens, imagery, interaction, responsive behavior and non-goals. Compare two distinct concepts when starting from scratch.
4. Map journey and content hierarchy before styling. Every page has a primary job; every section earns its position. Prefer real product evidence, credible photography, honest copy.
5. Build representative hero and one critical flow first. Inspect rendered desktop/mobile. Refine before expanding.
6. Implement using semantic HTML, scoped CSS where applicable, shared tokens and accessible controls; preserve existing integrations. Use animation/3D only where it communicates, with reduced-motion and fallback.
7. Apply quality-assurance/release-gate.md; use actual browser screenshots, keyboard and flow tests. Never mark unrun tests passed.
8. Deliver a decision log: selected direction, source cases, key changes, QA evidence, remaining blockers. Store new transferable patterns in this repository.
## Research mode
For a URL, record public evidence; inspect layout, typography, color, visual assets, interaction, mobile, conversion and implementation clues. Separate observed, inferred, unknown. For collection tasks use research/protocol.md and update ROADMAP.md.
## Conflict resolution
User constraints and truthful content > usability/accessibility > business task > project design tokens > chosen art direction > optional skill heuristics. Never impose a global look. Do not alter pricing, payments, auth, SEO indexability or booking links without scope.

## Design knowledge routing (batch 02)
Before art direction read art-direction/brief.md and visual-storytelling/playbook.md. Before component design read design-psychology/heuristics.md and typography/localization.md. Retrieve relevant case and pattern IDs from benchmark-websites/README.md and batch pattern catalogs. Treat E1 patterns as hypotheses, not visual findings or conversion evidence.

## Professional system routing (batch 03)
Choose external resources through skills/routing-matrix.md and validate exact revisions before execution. Read brand-identity/system.md for identity; color-systems/semantic-tokens.md and typography/type-systems.md for foundations; motion-design/system.md for animated interfaces; data-visualization/guide.md for results/diagrams; design-engineering/handoff.md before implementation. Professional case studies are E2 documentation, not measured visual findings.

## Localization and implementation (batch 04)
Use relevant locale dossiers as hypotheses, not prescriptions. Run quality-assurance/audit.py where a browser is available, review screenshots and complete manual gates. Experiment fixtures are examples for testing, not universal production templates. Preserve core user task before promotional text. Report network blocks, failed checks and untested dimensions explicitly.

## Batch 05 routing
Use hero-library/patterns.md for composition; result-design/playbook.md and share-design/playbook.md for results and export; creative-coding/guide.md for procedural visuals. Local experiments are not universal templates. Test preview and exported bytes, privacy and locale.

## Batch 06: visual quality loop
Before font acquisition read typography/font-licensing.md; define component states with component-library/state-matrix.md and visual-assets/photography-brief.md when photography is needed. Apply quality-assurance/design-critic.md with rendered evidence, fix and retest before release. Export flows must preview before action, preserve privacy and verify actual downloaded files.

## Batch 07: select art direction deliberately
Read design-styles/selection-matrix.md and the chosen profile under design-styles/profiles/. Distinguish sourced historical principles from authored modern adaptations; never present a cultural label as proof of local taste. Compare different compositions with the same content. For responsive components see design-engineering/adaptive-layout.md.

## Batch 08: industry and locale routing
Select the most specific relevant industry profile from industry-research/profiles.tsv and its group playbook; treat the suggested page sequence as a hypothesis. Use cultural-aesthetics/locale-index.tsv to identify local validation tasks, not aesthetic stereotypes. Read the relevant case evidence and verify service, business claims, terms, route and language behavior before release. If service is degraded, show accurate unavailable states, preserve useful information and avoid false active actions.

## Batch 09: select visual assets
Use typography/pairings.json, color-systems/palettes.json and hero-library/briefs.json as starting candidates. Choose by actual task and art direction, not random combinations. Verify font files/revision/license, native glyph coverage, actual layout and interaction contrast. Palette math covers designated opaque pairs only; use quality-assurance/check-palettes.py and manual browser checks. Compare two concepts in the offline visual atlas if useful; its font fallback and hero text briefs are not production proofs.

## Batch 10: motion and component engineering
Select motion patterns from motion-design/pattern-library.md and component-library/implementation-briefs.md. Default static where motion has no task value, prefer native semantic controls, preserve explicit user motion preference and visible feedback. Use local Form & Motion only as a starting point, not a global look. Run real browser tests and manual accessibility checks; validate Atlas data using sync.py --check after changing the canonical JSON.

## Mandatory visual quality correction
Read quality-assurance/visual-admission.md before design work. Do not count or reuse experiments as visual assets unless admitted by the separate visual gate. Form & Motion Lab 04 is rejected visually; it may be consulted only for isolated technical behavior. Prioritize actual visual benchmark acquisition and art direction rather than increasing pattern or experiment counts. If only E1 page text is available, report that visual study is blocked. No high-quality claim from functionality, contrast math or automated screenshot generation alone.


## Source activation correction
Mandatory pre-code step: follow quality-assurance/skill-use-evidence.md and skills/pinned-design-sources.json. The previous routing steps are not sufficient until actual upstream guidance has been read and applied. Do not claim skill runtime execution without evidence. Review the plan against generic defaults and previous rejected renders before any UI implementation. Prioritize actual reference material; if blocked, report it instead of generating another speculative showcase.
