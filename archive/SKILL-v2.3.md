# Historical v2.3 entrypoint (superseded)

---
name: global-design
description: Design a new website from a product brief or upgrade an existing site's aesthetics from a URL. Choose context-specific art direction, build a working website, and verify visual and functional quality before authorized release. Use for design, redesign, UI/UX and visual audit.
---
# Global Design v2 — design production system

Use one entrypoint. The user supplies a URL, a product idea, or existing project files. Do not make the user select fonts, themes, or skills. Infer nonessential preferences from evidence and disclose assumptions; never infer business facts, permissions or assets. Read project instructions first. A request to inspect is read-only; redesign authorizes a candidate, not automatic live deployment.

## Route
- Existing website visual upgrade: [workflows/upgrade.md](../workflows/upgrade.md). Default lead: Anthropic frontend-design; Hallmark only when explicitly named for an existing design. Preserve business truth and existing functionality.
- New website: [workflows/create.md](../workflows/create.md). Default lead: Hallmark, or frontend-design when better suited and documented. Respect the actual upstream scope.
- Audit-only: follow [workflows/audit.md](../workflows/audit.md) for a local report. Separate observations from inferences. Stop after review. Skip implementation and release stages.
- Research collection: [research/protocol.md](../research/protocol.md). Do not turn a design request into a collection task.

Read [production operating contract](../workflows/operating-contract.md) and [role routing](../workflows/roles.md). Run `node engine/check.mjs <run.json>` when Node is available; it validates the workflow record, not beauty or external facts. When unavailable, apply the same gates manually and state the blocker.

## Required execution for create and upgrade
1. Intake: where industry and locale match, use `node engine/brief.mjs <industry-id> <locale>` to retrieve prompts and verify them against project facts. Identify audience, locale, primary job, evidence, platform, constraints, and scope. For redesign capture incumbent routes, critical integrations and desktop/mobile renderings before editing.
2. Research: retrieve real reference pages with at least three distinct relevant desktop/mobile visual records. Compare subject, hierarchy, scale, assets and tasks; no copying. Record blocked references. Source/text evidence is not rendered evidence.
3. Direction: read actual chosen upstream skill at pinned revision, relevant references, and project truth. Compare two content-led compositions, not theme swaps. Choose an explicit visual thesis, typography roles, layout, imagery, motion rationale and tokens. Use templates/DESIGN.md and templates/production-run.json. Resolve facts and assets before making claims.
4. Prototype: build an actual runnable representative page and critical interaction with genuine content. Capture desktop/mobile; inspect at full size. Do not substitute a generated screenshot for a working site. If visual research is blocked, any requested work must be marked exploratory, not approved.
5. Critique: separate reviewer (independent agent where actually available, otherwise human review; self-critique remains provisional). Compare with brief and benchmarks. Fix all blockers, record rejected direction and re-review at the current revision. No invented grades, skill stamps or self-approval.
6. Integrate: expand only after the visual gate; check shared tokens and page-specific layouts, actual device sizes, accessibility, image loading and critical flows. For upgrades diff URLs, SEO metadata, analytics, forms, booking, payments/auth/data as applicable. No changes outside scope.
7. Deliver: working preview, source changes, actual screenshots, decision log, test evidence, remaining limitations. Publish only with explicit authorization for the revision and a rollback plan. Human rejection blocks release.

## Knowledge library
Existing catalogs, patterns, industry/locale dossiers and experiments are resources, not validated templates. Retrieve relevant items via workflows/roles.md; the previous detailed routing remains available in archive/SKILL-v1.md. Mandatory quality rules: quality-assurance/skill-use-evidence.md, quality-assurance/visual-admission.md and quality-assurance/release-gate.md. Use the stricter rule where applicable. Technical fixtures never count as approved aesthetics.

## Definition of success
The site communicates the actual product or brand, helps the intended visitor complete the job, is distinct from interchangeable AI templates, works at real screen sizes, and has evidence-backed visual acceptance. If any gate is blocked, report it and do not invent results. No claim that third-party skill runtime ran unless actually executed.


## Live-versus-draft guard
For URL requests use the public browser evidence before drawing conclusions from theme files or a CMS preview. Follow quality-assurance/live-capture.md. If the live site and backend differ, record observed evidence and unknown cause; do not edit the wrong version. Treat consent-obscured, missing media, or timed-out renders as partial, not full references.