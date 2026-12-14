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

## v3 项目接入

把所需版本完整放到助手能读取的位置。使用支持项目说明的助手时，在已有项目说明中追加下面一段，将路径改成实际位置。不要覆盖其他项目规则。

> 收到新建网站、改版或只审查的请求时，读取 /absolute/path/to/global-design/SKILL.md，并按该任务的工作流执行。先复用项目内容。默认推荐一种方向并推进到可运行候选，明确要求先看方案时停在该范围。审查只读，发布另需明确授权。

之后只需要给一句想法或网址。命令行助手可在目标项目目录用 [start.mjs](../engine/README.md) 准备私有记录。不能执行命令时仍可依照工作流设计与交付，缺少的验证必须注明。
