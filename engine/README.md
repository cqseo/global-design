# Run a project, then check the evidence

The host coding agent builds and opens pages. These commands do not call a model, choose a style, browse, assume access, or deploy. Use a current Node LTS. The image check additionally requires Python 3 with Pillow in that interpreter. Set GD_PYTHON to its executable when needed. The checker reports unavailable decoding and blocks full approval rather than guessing.

## One-line intake

Run these commands **from the target project** with the absolute path to this skill. A project folder can contain sensitive evidence. Keep it outside public output and add `.global-design-runs/` to the project's ignores. Do not commit it.

```sh
node "$GD/engine/start.mjs" "做一个拼豆图纸生成器"
node "$GD/engine/start.mjs" --type=b2b "升级 https://pack.example/ 保留询盘"
node "$GD/engine/start.mjs" "仅分析 https://pack.example/"
```

Accepts `--mode=create|upgrade|audit` and `--type=utility|brand|b2b`. An explicit read-only request wins. A bare URL suggests upgrade. An unclassified brief defaults to brand. Read the brief and verify routing. For audit only, return a report without creating project files. If the user wants to see studies before implementation, plan_only returns a recommendation to compare directions and stop. This also creates no files. Other requests create an isolated folder, DESIGN.md, run.json, candidate/ and evidence/. Do not pass sensitive URLs or credentials on a command line.

## Attach a revision

Set RUN to the printed absolute manifest path. All evidence names are relative to that file's directory. Put a copy of the built application in candidate/ or specify a relative build.directory and build.entry under the run folder. For a server app use the relevant compiled route entry or an immutable export with its scripts, then record the actual preview URL. Do not store runtime caches in the build tree.

```sh
node "$GD/engine/record.mjs" "$RUN" seal
```

The command binds the revision to a SHA-256 over sorted names and file contents. Changing a script invalidates the build. For another revision start a fresh run, carry forward relevant context, then capture again. The optional argument after seal names a revision. Sealing does not set any pass status.

## Collect in the browser

Use the host browser. Open the sealed preview, exercise the critical action and inspect actual outcomes. Take a fresh viewport screenshot at each state. Save files under evidence/. Use the real CSS viewport and device pixel ratio. Do not resize or relabel a capture to pass these checks.

```sh
node "$GD/engine/record.mjs" "$RUN" shot input evidence/in.png 390 844 / 1
node "$GD/engine/record.mjs" "$RUN" shot result evidence/out.png 390 844 / 1
node "$GD/engine/record.mjs" "$RUN" shot error evidence/bad.png 390 844 / 1
node "$GD/engine/record.mjs" "$RUN" shot recovery evidence/retry.png 390 844 / 1
node "$GD/engine/record.mjs" "$RUN" flow 390 evidence/bad.png evidence/retry.png "Retry a valid file" "Generated the expected grid and verified downloaded cells" evidence/phone-log.md
node "$GD/engine/check.mjs" "$RUN"
```

Commands above show the utility example. Use actual filenames, observations and a nonempty local log. Repeat at 1440 with the observed height. The primary state sets prototype.desktop or prototype.mobile. Record one successful flow per width from a distinct before state to the last **core** state. For brand use action. For utility and B2B use recovery. Add any required extra states for interior pages and task-specific coverage. The full release matrix remains separate. Screenshots are still PNG, JPEG or WebP up to 32 MP and 32 MiB each. Decoded pixels, dimensions, byte hash and capture metadata are checked. Exact pixel reuse across different states requires a fresh demonstrative view. A different hash does not imply a different design.

## Fill only supported assertions

- Use the existing intake, skills and selection fields. For each observation use a real timestamp and desktop/mobile file paths. The upgrade baseline includes desktop/mobile plus a written inventory. Reference desktop images must span 960 physical pixels or more. Use portrait mobile views for these baseline checks.
- Each concept includes id, composition, subject, rationale, assets, focal_point, first_action, reading_order, and study (an actual image path). Supply selected_concept, selection_reason, and tradeoff. The two studies must differ. A separate reviewer records concept_review.difference. The selected study can reuse its first state by the same path.
- Each required state has a modules entry with state, question, subject, action, result, implementation, mobile, test. Keep the module descriptions concrete and brief. See the [mapping](../workflows/design-to-code.md).
- Every passed review, approval, prototype or release item needs status, revision, build_sha256 and evidence (a nonempty local file). Use the binding printed by seal. Keep status pending when unknown. Preserve critique.reviewer, reviewer_type, findings and open_blockers. Use feedback entries with revision, scope, decision and reason. A rejected current revision blocks release. Never convert an unconfirmed preference into approval.
- Set kind to fixture for synthetic examples. A real project must still match the original gate rules and evidence checks. A sample cannot become an authorized site through a test.

## Results and compatibility

`status.candidate` describes a sealed, partially evidenced preview. Share an exploratory draft with limitations even when other gates remain pending. `status.visual`, `status.regression`, `status.release` are separate. The original preview_ready and release_ready fields remain strict. Reports summarize local evidence and recorded judgments. They cannot attest origin, human identity, endpoint availability, aesthetics or real business outcomes. Read the files and verify independently.

Exit 0 means a complete recorded release decision or a read-only audit instruction (never release-ready). Exit 2 means unresolved requirements. Exit 1 means invalid input or an invocation error. Older manifests are readable and marked unverified until migrated. For programmatic use, pass the manifest directory to evaluate(run, root). The former pure assertions are exposed as evaluateAssertions for isolated synthetic tests only. Never use them to allow publication.

## Reproduce

```sh
node engine/test.mjs
node engine/evidence.test.mjs
node engine/check.mjs examples/aurelia-audit.json
```

The last command is expected to exit 2. Run [the browser fixtures](../experiments/workbench/README.md) separately. Tests create temporary local data and never deploy. Original v2 checks and historical results stay in the repository.
