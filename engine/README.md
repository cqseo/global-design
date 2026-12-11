# Workflow checker (Node.js, no external packages)
Copy templates/production-run.json into the target project's local run directory. Fill fields using actual evidence. Run:
```sh
node engine/check.mjs examples/aurelia-audit.json
node engine/test.mjs
```
Exit 0 means required assertions for release are present; 2 means blocked (normal during design); 1 means malformed input or CLI failure. The checker outputs next, preview_ready, release_ready and all missing checks. It does not inspect URLs/screenshots, check that reviewers exist, launch skills, or publish. Example data marked synthetic is solely for testing, never real evidence. A user's explicit request for design does not by itself grant publish approval. For a new build baseline/preservation are not required, but actual integrations are tested in functional_review.
Tests: the exact route/evaluate/fixtures function bodies were executed in an isolated JavaScript environment during authoring; 15/15 synthetic assertions passed. Node CLI wrapper and test module as files were not executed in that environment. Run both in Node to verify integration.

2026-12-11: fetched check.mjs, test.mjs and original Aurelia manifest at commit 390b1421fc1d60b07ae0f568e9a8a6de8191d71d via GitHub connector and wrote them to a temporary directory on authorized server. Ran actual Node modules: test exit 0, 15/15 synthetic cases; original Aurelia gate exit 2 as expected. Direct raw GitHub download from server reset; connector-sourced transfer used instead. This verifies CLI integration of that revision, not visual acceptance.