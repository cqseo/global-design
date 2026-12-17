# Global Design v2.4 · 产品 UI/UX 设计技能包

给出产品想法，得到能亲手试用的界面。提供老网站或项目代码，先找出用户完成任务时遇到的阻碍，再重构页面和交互。支持在明确要求时只做审查或设计方案。

### 可以直接这样说

- “做一个面向美国用户的图片压缩工具。希望用户拖入多张图后能比较清晰度和体积，选好再批量下载。”
- “帮我重构这个包装网站，让买家能按用途选袋型、比较规格并申请样品，保留现有产品网址、询价接口和埋点。先给预览。”
- “只检查手机上的预约流程，列出最影响下单的问题，别改站。”

### 使用方式

将 [SKILL.md](SKILL.md) 作为支持技能的编程助手入口，或按[接入方式](integration/README.md)使用。助手负责读懂需求、选择构图、实现与测试。命令行工具提供辅助信息，单独运行不会生成网站或修改线上服务。

| 可用资料 | 解决的问题 |
|---|---|
| [任务与构图](references/product.md) | 工具、商店、编辑器、采购和后台首屏该呈现什么 |
| [旧站重构](references/redesign.md) | 哪些功能、数据、链接和搜索信息需要保留 |
| [交互状态](references/interaction.md) | 如何处理错误、重试、撤销、键盘导航与手机输入 |
| [实测与交付](references/verify.md) | 如何比较改前改后并检查主流程 |
| [设计来源](references/sources.md) | 采用哪些开源设计经验及其适用范围 |

**入口：[SKILL.md](SKILL.md)** · [操作合同](workflows/operating-contract.md) · [旧站升级](workflows/upgrade.md) · [从零设计](workflows/create.md) · [只读审查](workflows/audit.md) · [职责路由](workflows/roles.md) · [接入方式](integration/README.md)

### 快速开始

用 Node.js 20 或更高版本在仓库根目录运行。以下命令不用安装额外依赖。

```sh
node scripts/plan.mjs upgrade packaging en-US "选咖啡袋并申请打样"
node scripts/plan.mjs create custom auto "图片压缩工具"
node engine/brief.mjs seo-utility ja-JP
node engine/test.mjs
node --test engine/*.test.mjs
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
