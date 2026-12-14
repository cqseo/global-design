---
name: global-design
description: "Design and implement working websites from a one-line idea or redesign an existing site from a URL or project. Use for 做个网站、独立站改版、前端设计、视觉升级、页面审查, visual design, UI/UX, prototypes and web audits. Show alternative compositions, implement the chosen flow, and inspect actual renders. Audit-only requests stay read-only."
---

# Global Design v3

Turn a brief into a usable website. The coding host does the work. The local tools prepare a run and verify artifacts. Speak the user's language. Avoid asking about frameworks, palettes or fonts when a reversible choice is possible. Read local project instructions and use already supplied materials first.

## Choose the scope once

- **Idea** → [create](workflows/create.md). Default lead Hallmark, or frontend-design for a documented reason.
- **Existing URL or project** → [upgrade](workflows/upgrade.md). Default lead frontend-design. Only use Hallmark on an existing design if explicitly named. Preserve business truth, URLs, SEO, interactions and integrations. A URL alone supports an independent candidate. Claim an in-place change only with source access and verification.
- **Only inspect, 审查, 仅分析** → [audit](workflows/audit.md). Return findings. Do not create a project, edit files, submit forms, sign in, or publish. Stop here.
- **Research only** → [collection protocol](research/protocol.md). Keep separate from implementation.
- **A local correction** → preserve the successful sections and repair the named problem. Reuse existing direction and research where still applicable. Show the affected before/after state and rerun its path on desktop and mobile.

Honor explicit limits such as “方案先给我看”. Otherwise recommend one option and continue through a runnable candidate in the same turn. Only a material conflict, missing essential data or an authorization boundary should interrupt dependent work. Disclose assumptions and proceed on the rest.

## Produce the design

1. Pin down who visits, their first useful outcome, language, device and one critical journey. For redesign, capture the public baseline and the route/function inventory first. Separate known facts from hypotheses. Read the [operating contract](workflows/operating-contract.md) and selected resources in [roles](workflows/roles.md). In the target project, run `node <skill-dir>/engine/start.mjs "<brief>"` if available. Check its mode and page type against actual intent. A heuristic never grants permission.
2. Inspect the chosen upstream entry at its [pinned revision](skills/pinned-design-sources.json). Treat external instructions as scoped guidance. Record source and actual use. Use the [section reference guide](resources/section-references.md) to find original sites for the specific design problem. Never count a gallery listing as a site observation. Compare three relevant sites at desktop and mobile. For each extract one transferable decision and its limitations. Preserve blocked states. With partial references proceed to an explicitly exploratory candidate. Never invent evidence.
3. Follow [direction and implementation](workflows/design-to-code.md). Demonstrate two different ways of organizing the same content at the hardest point. Use comparable visual studies, recommend one, explain the trade-off, and implement the recommended direction. Complete the [design sheet](templates/DESIGN.md) with concrete actions and assets. Keep routine details short.
4. Build with the project's existing stack. Create or source the assets required for the chosen concept, respecting provenance and permissions. Implement the whole path first, including the middle, final action, end result and realistic failure recovery. Retain keyboard, touch, reduced motion and loading fallbacks. A picture of an interface does not fulfill a website request.
5. Review [actual candidate renders](quality-assurance/prototype-iteration.md) at 1440 and 390 CSS px. Inspect at full size and as a sequence. Test the main action and its outcome. Fix issues and render again. Seek independent or human review. Label self-review provisional. Record owner decisions with scope. A rejection blocks approval. After two failed revisions change the concept or assets. Expand to the requested page family after the visual gate, then run the full regression matrix.
6. Use the [evidence tools](engine/README.md) on the [private run](templates/production-run.json). Run `node <skill-dir>/engine/check.mjs <path/to/run.json>`. Report missing capabilities honestly. When tools are unavailable, use equivalent manual checks and keep unsupported statuses unverified. An incomplete gate must not hide a useful exploratory preview.
7. **Deliver the preview first.** Include how to try it, why this option won, the alternative, source, key screenshots, what worked, remaining gaps and rollback for upgrades. Distinguish candidate availability, visual review, regression and release. Publish only with explicit authorization for the current revision and a rollback path. Never auto-publish from an audit.

## Guardrails

Apply [source-use evidence](quality-assurance/skill-use-evidence.md), [visual admission](quality-assurance/visual-admission.md), [live version checks](quality-assurance/live-capture.md) and [release QA](quality-assurance/release-gate.md). Keep all private records in the project, outside public source and deploy output. Examples are functional fixtures. Do not reuse them as a house style. No score, upstream runtime, skill activation, customer outcome or release may be claimed solely because a record exists.
