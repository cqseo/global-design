# Local workflow tools

Use Node.js 20+ from the repository root. The checker, brief lookup, audit report and tests have no package dependencies. Live browser collection is a separate optional step.

## Choose a workflow

| Task | Start | What a successful check means |
|---|---|---|
| New build or upgrade | Copy [production-run.json](../templates/production-run.json) into the project's private run directory. Set mode to create or upgrade. | The declared release requirements are present for the candidate. |
| Read-only review | Follow [audit.md](../workflows/audit.md). Run `node engine/audit.mjs init <capture-dir>` on [live-capture](../quality-assurance/live-capture.md) output. | Report fields and local evidence checks passed. Findings can remain open. |

Run `node engine/check.mjs <manifest.json>` for either workflow. Check the mode and readiness fields in JSON. Exit 0 means the selected workflow is complete, 2 means blocked, 1 means invalid input or invocation. Release automation must explicitly require release_ready. Audit always returns false for release_ready and preview_ready. When using the module directly, pass `evaluate(run, manifestDirectory)` for audits.

Create and upgrade check declarations only. They do not read the screenshots. Include three observed reference sites with parseable capture dates and different desktop/mobile paths. URLs on the same hostname count once, including www aliases. Confirm real independence and relevance manually. Record at least one nonblank critique note or a finding with evidence. If owner acceptance is inapplicable, set owner_approval_required to boolean false explicitly. Otherwise supply current acceptance. Rejection still blocks. Explicit publishing permission and rollback remain separate requirements.

The historical [Aurelia example](../examples/aurelia-audit.json) is an upgrade proposal despite its filename. It remains blocked at research. Keep real project records private. No command here judges design quality, launches third-party skills, grants consent or deploys.

## Retrieve project prompts

```sh
node engine/brief.mjs packaging en-US
node engine/brief.mjs seo-utility ja-JP
```

Use exact IDs from [industry profiles](../industry-research/profiles.tsv) and [locales](../cultural-aesthetics/locale-index.tsv). Treat results as questions for discovery. No locale fallback or assumptions about a client's business.

## Regression checks

```sh
node engine/test.mjs
node --test engine/audit.test.mjs
node engine/check.mjs examples/aurelia-audit.json  # expected exit 2
```

The tests use synthetic data and local temporary files. The old test-results.json records the original v2 run. For browser setup and limitations see [capture notes](../quality-assurance/live-capture.md).

## Product experience checks

Run `node --test engine/*.test.mjs` for audit, planning and structural comparison tests. Where Playwright and Chromium are already available, run `node engine/browser-smoke.mjs` for offline DOM sampling and regression detection at five widths. Optionally set GD_CHROME_PATH to an existing compatible browser. The browser test uses only an in-memory fixture. It does not test a client site or replace visual review.
