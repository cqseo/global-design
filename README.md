# Global Design v2.3 — 全球网站设计生产系统

输入一个网站 URL 或产品需求，输出有品牌辨识度、可操作、经过真实视觉审查的网站。不是自动套模板，不是单纯设计资料合集。

| 工作模式 | 输入 | 交付 |
|---|---|---|
| 现有网站审美升级 | URL / 项目源代码 | 保留业务功能的新版实际网页预览、审查与变更记录 |
| 从零设计 | 产品想法 / 简短需求 | 行业与用户研究、品牌艺术指导、实际可运行网站 |
| 只审查 | URL / 页面 | 证据化问题清单，不修改线上 |
 
**入口：[SKILL.md](SKILL.md)** · [操作合同](workflows/operating-contract.md) · [旧站升级](workflows/upgrade.md) · [从零设计](workflows/create.md) · [只读审查](workflows/audit.md) · [职责路由](workflows/roles.md) · [接入方式](integration/README.md)

### 快速开始

用 Node.js 20 或更高版本在仓库根目录运行。以下命令不用安装额外依赖。

```sh
node engine/brief.mjs packaging en-US
node engine/brief.mjs seo-utility ja-JP
node engine/test.mjs
node --test engine/audit.test.mjs
```

- **准备设计**。从 [50 个行业](industry-research/profiles.tsv) 和 [30 个地区](cultural-aesthetics/locale-index.tsv) 选择 ID，生成页面顺序、业务证据、关键功能和本地化检查建议。请用项目资料核实。
- **只审查网站**。按[只读审查步骤](workflows/audit.md)采集网页、填写观察并生成中文 Markdown 报告。浏览器采集另需 Puppeteer。证据不完整时仍能导出草稿。
- **新建或改版**。复制[项目记录模板](templates/production-run.json)，用 `node engine/check.mjs <记录路径>` 验收。用 `node engine/check.mjs examples/aurelia-audit.json` 可复现[改版案例](design-studies/aurelia-redesign-regression.md)在研究阶段被拦截的结果，预期退出码为 2。

[命令与验收说明](engine/README.md) · 只读审查通过不代表允许发布。视觉效果需要查看真实画面并独立复核。当前尚无获批的商业视觉成品。

## 原有设计知识库（继续保留）

目标：持续积累可复用的设计知识、开源技能、真实网站案例、文化审美和质量标准，帮助 AI 交付具有独立品牌、当地适配和真实商业价值的网站。与 [global-human](https://github.com/cqseo/global-human) 互补：前者研究如何设计，后者研究人类需求。

## 使用入口
- [SKILL.md](SKILL.md)：总调度，适用于新建、改版、审查。
- [AGENTS.md](AGENTS.md)：仓库维护与 AI 操作约束。
- [skills/catalog.md](skills/catalog.md)：第三方 Skill、组件、工具，按职责选用。
- [design-styles/catalog.md](design-styles/catalog.md)：30 种风格及适用边界。
- [benchmark-websites/](benchmark-websites/)：候选站与证据化案例。
- [cultural-aesthetics/guide.md](cultural-aesthetics/guide.md)：本地审美研究。
- [industry-research/playbook.md](industry-research/playbook.md)：行业策略。
- [quality-assurance/release-gate.md](quality-assurance/release-gate.md)：评分与发布门槛。
- [research/protocol.md](research/protocol.md)：采集、去重、证据、授权。
- [ROADMAP.md](ROADMAP.md)：目标与真实进度。

## 原则
不以 GitHub Star 代替质量；不以模板代替艺术指导；不假装已经验证案例；不抄袭品牌资产；不安装未审查脚本。先选方向，再生成页面，最后真实浏览器验收。每次研究都增加可执行规则，而不仅是网址。

本仓库公开：不得提交客户私人信息、凭据、内部经营数据、未经授权的图片或第三方代码。第三方链接不代表本仓库拥有其版权。

## Batch 02: design knowledge
- [Observed case index](benchmark-websites/README.md)
- [Design psychology](design-psychology/heuristics.md)
- [Art direction](art-direction/brief.md)
- [Typography and localization](typography/localization.md)
- [Visual storytelling](visual-storytelling/playbook.md)
- [Layout patterns](layout-patterns/observed-batch-01.md) · [Interaction patterns](interaction-patterns/observed-batch-01.md) · [Conversion patterns](conversion-patterns/observed-batch-01.md)


## Batch 03: professional design systems
- [Skill verification](skills/verification-2026-12-10.md) · [Task routing](skills/routing-matrix.md)
- [Brand identity](brand-identity/system.md) · [Scenario](design-studies/scenario.md) · [Capacity](design-studies/capacity.md)
- [Color](color-systems/semantic-tokens.md) · [Type](typography/type-systems.md) · [Motion](motion-design/system.md)
- [Data visualization](data-visualization/guide.md) · [Design engineering](design-engineering/handoff.md)


## Batch 04: localization and executable experiments
- [Nordic calendar](cultural-aesthetics/nordic-calendar.md) · [Traditional Chinese content](cultural-aesthetics/traditional-chinese-content.md)
- [Daily utility experiment](experiments/daily-utility/README.md) · [Browser diagnostics](quality-assurance/automation.md)
- [Layout](layout-patterns/observed-batch-02.md) · [Interaction](interaction-patterns/observed-batch-02.md) · [Conversion](conversion-patterns/observed-batch-02.md)


## Batch 05
- [Hero](hero-library/patterns.md) · [Results](result-design/playbook.md) · [Sharing](share-design/playbook.md) · [Creative coding](creative-coding/guide.md)
- [Result Studio experiment](experiments/result-studio/README.md) · [Test results](experiments/result-studio/test-results.json)
- [Layout](layout-patterns/observed-batch-03.md) · [Interaction](interaction-patterns/observed-batch-03.md) · [Conversion](conversion-patterns/observed-batch-03.md)


## Batch 06: visual review and component states
- [Font licensing](typography/font-licensing.md) · [Component states](component-library/state-matrix.md) · [Design critic](quality-assurance/design-critic.md) · [Photography](visual-assets/photography-brief.md)
- [Updated Result Studio](experiments/result-studio/README.md) · [Repeatable tests](experiments/result-studio/test.py)
- [Layout](layout-patterns/observed-batch-04.md) · [Interaction](interaction-patterns/observed-batch-04.md) · [Conversion](conversion-patterns/observed-batch-04.md)


## Batch 07: art direction atlas
- [30 style playbooks](design-styles/catalog.md) · [Selection matrix](design-styles/selection-matrix.md) · [Historical source notes](design-styles/source-notes.md)
- [Adaptive component layout](design-engineering/adaptive-layout.md)


## Batch 08: industry and locale atlas
- [50 industry profiles](industry-research/playbook.md) · [TSV index](industry-research/profiles.tsv)
- [30 locale entries](cultural-aesthetics/locale-index.tsv) · [Japan retail](cultural-aesthetics/japan-retail.md) · [Service localization](cultural-aesthetics/service-localization.md)
- [Layout](layout-patterns/observed-batch-05.md) · [Interaction](interaction-patterns/observed-batch-05.md) · [Conversion](conversion-patterns/observed-batch-05.md)


## Batch 09: visual asset atlas
- [Font pairing atlas](typography/pairings.md) · [License records](typography/font-sources.json)
- [30 palettes](color-systems/palettes.md) · [Contrast checker](quality-assurance/check-palettes.py)
- [24 hero briefs](hero-library/briefs.md) · [Offline visual atlas](experiments/visual-atlas/README.md)


## Batch 10: interaction engineering
- [18 motion briefs](motion-design/pattern-library.md) · [12 component briefs](component-library/implementation-briefs.md)
- [Form & Motion experiment](experiments/form-motion/README.md) · [Test evidence](experiments/form-motion/test-results.json)
- [Atlas sync](experiments/visual-atlas/sync.py)


## Visual quality correction
- [Visual admission standard](quality-assurance/visual-admission.md): distinguishes technical fixtures, design candidates and approved visual references.
- Form & Motion is a technical fixture with rejected visual quality, not a design showcase. No existing experiment is currently classified as an approved visual reference.


## Skill activation correction
[Pinpointed upstream entrypoints](skills/pinned-design-sources.json) · [Mandatory actual-use evidence](quality-assurance/skill-use-evidence.md). Registry entries are discovery, not proof of execution. Rejected designs are anti-references, not examples to reproduce.


## V2 live visual evidence
- [Public-browser capture tool](quality-assurance/live-capture.md) and [Aurelia live visual review](design-studies/aurelia-live-visual-review.md). Four comparator sites investigated, partial states explicitly marked; actual Node v2 CLI test passed 15/15. No new approved visual design.

## V2.2 working candidate comparison
[Commercial prototype comparison](design-studies/aurelia-prototype-v2.md) · [10 actual viewport/interaction results](design-studies/aurelia-prototype-v2-results.json) · [prototype iteration gate](quality-assurance/prototype-iteration.md). Functional results passed; visual admission remains pending.
