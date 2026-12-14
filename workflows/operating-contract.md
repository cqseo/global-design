# Operating contract
The production system has seven build stages, two build modes and a separate read-only audit route. It is executed by the host coding agent; role names are responsibilities, not automatically spawned agents. No paid API, browser, external skill runtime or deployment authority is assumed.

| Stage | Deliverable | Gate |
|---|---|---|
| Intake | PRODUCT.md or equivalent, scope and run record | Product truth and primary job known; assumptions visible |
| Research | incumbent baseline (upgrade) and three distinct visual references | actual desktop/mobile capture, URL, date and observations |
| Direction | two different compositions; chosen DESIGN.md; asset brief | lead source actually read, subject-specific idea, rights and relevant images |
| Prototype | representative working page, middle or result, ending and critical action | rendered desktop/mobile and actual preview path |
| Critique | separate critique, changes, repeat render | no unresolved visual blockers; required owner approval current |
| Integration | complete requested scope and test matrix | task works and original functionality preserved |
| Release | preview, decision log, reversible handoff | production release only with current explicit permission |

Create a per-project run record using templates/production-run.json. Record a content hash, commit ID or stable candidate revision, and tie approval/test records to it; bump revision on materially changed candidate and rerun affected checks. Keep manifests/evidence locally unless approved for public sharing. `node engine/check.mjs <manifest>` reports the first blocked stage and all missing assertions. The v3 checker opens local files and decodes screenshots. Review the contents, authenticity, task outcome and visual quality separately. Use manual verification if Node is unavailable. Partial previews can be delivered as unapproved candidates when appropriate, not represented as production-ready.

## Design review loop
A reviewer uses actual renders, not the builder's intentions. Assess subject fit, hierarchy, typography, composition, meaningful imagery, craft, density, mobile behavior and user path. Annotate specific region, issue, consequence, proposed correction and severity. Compare with observed references, not screenshot thumbnails. If no independent agent is available, present an explicit human review request after showing a working candidate; do not claim independence. Prior rejection must be addressed by a changed concept or targeted evidence-backed correction. After two failed rounds, stop repeating the same art direction; reevaluate the brief and assets.
## Asset rule
Prefer owner-supplied real photos, screenshots and product data. Source or generate illustrative assets only if appropriate and rights are clear. No invented premises, staff, testimonials, outcomes or screenshots presented as actual. Every asset should explain a service, product, proof or atmosphere. Use correct aspect and crop per viewport; keep rendering/illustration captions visible. A beautiful still life cannot substitute for an accurate service demonstration.
## Shipping rule
No live changes from an audit or repository-system task. Preserve backups and a reversible release path. Explicit publish authorization for the exact scope, not inferred from an unrelated request. Keep all critical actions discoverable without animation. A valid manifest is necessary process evidence, never proof of quality.


## Public render truth (2026-12-11)
Before assigning aesthetic faults, distinguish public live render, authenticated draft, cached page and candidate. Capture public desktop/mobile, requested/final URL and timestamp; record visible styles and asset readiness. If source and live visual differ, describe both and do not invent cause. Use quality-assurance/live-capture.md. Consent overlays, unrendered media and navigation timeouts remain partial reference evidence and cannot satisfy the three-reference gate. Screenshots alone never prove critical flow preservation.

Before integrating either prototype, apply [prototype iteration gate](../quality-assurance/prototype-iteration.md): compare actual content, critique rendered revisions, verify image roles, and rerun viewport checks. Prototypes may be delivered for feedback even when visual references or asset permissions are incomplete, but never approved or published.

## Status separation

Use [engine guidance](../engine/README.md). A preview can be shared as an unapproved, reversible candidate with gaps stated. This does not require publication or permission to modify a live site. Visual acceptance, business regression and release authorization remain separate. Start another run on change. Preserve the previous review and only reuse applicable, verifiable evidence. Human rejection concerns the named revision. A relative preference is not approval.
