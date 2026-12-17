# Use in an existing AI coding environment
This is a portable instruction repository plus Node manifest checker, not a service that auto-installs or activates in every chat. Use a local clone or explicit repository access. In project instructions point the agent to global-design/SKILL.md and the relevant workflow; do not copy all catalogs into every prompt.

## Minimal prompts
Existing website: "Use global-design to upgrade the aesthetics of https://example.com/; preserve functionality and deliver a runnable preview."
New site: "Use global-design to design and build a Finnish name-day lookup tool."
Audit only: "Use global-design to inspect this website; do not modify it."

## Host adapters (manual setup)
- Codex / agents that read AGENTS.md: add a link/path to the checkout's SKILL.md in the target project's instructions. Do not replace existing project AGENTS.md.
- Claude Code: use a project instruction or explicitly provide the skill folder according to the host's supported skill registration; read actual selected upstream entrypoint.
- Cursor / Antigravity / other hosts: include the same canonical instruction path in the project's supported rules mechanism. This repo does not assert automatic installation or current compatibility with any specific version.
- ChatGPT: provide repo URL and connected repository/tool access or the relevant files. A public URL alone does not grant filesystem, browser or deployment capability.

Use local `node <global-design-path>/engine/check.mjs <project-run.json>` if Node is present. Record actual host capability gaps. No unreviewed remote scripts or automatic paid tools. The host must run the workflow and verify evidence.


For an audit, follow [the read-only workflow](../workflows/audit.md). Check audit_ready for report completion. Any release integration must check release_ready explicitly, since exit code 0 is also used for a completed read-only audit.

## Portable product design skill

For a compact installation keep these paths relative to one skill root. The assistant reads SKILL.md. It can work without Node by reading the references and tables directly.

- SKILL.md and agents/openai.yaml
- references/ and scripts/
- industry-research/profiles.tsv and cultural-aesthetics/locale-index.tsv

The complete repository adds historical studies, production templates and release checks. Use the compact package to create or iterate a working preview. Complete independent review and the release workflow separately. A URL alone gives no administrative access to the site.

For a manual design prompt, run `node scripts/plan.mjs create custom auto "image converter"`. To check an existing site, follow [the local comparison procedure](../references/verify.md) for the same route and viewport. These helpers make no network requests and never submit a form.
