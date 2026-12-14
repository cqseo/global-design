# Global Design v3

给出一句产品想法、老站网址或现有代码，让能读写项目、打开浏览器的 AI 助手完成设计和实现。用户只需说清楚要做什么。默认比较两种构图，推荐一种并继续制作可运行候选。仅审查时保持只读。

| 输入示例 | 助手应交付 |
| --- | --- |
| 给我做一个照片转拼豆图纸的网页 | 两种关键状态小样、可操作的转换流程、桌面与手机预览、源码和已知限制 |
| 给这个包装站改版，保留原有收录和询价入口 | 现状与业务清单、改版候选、主要任务前后对照、回归结果和回退方法 |
| 仅分析这个页面 | 已观察的问题、影响、修改建议和复测方式。无目标修改 |

**[主入口](SKILL.md)** · [一次接入](integration/README.md) · [从创意到实现](workflows/design-to-code.md) · [验收命令](engine/README.md) · [交互示例](experiments/workbench/README.md)

## 先试一下

下载当前版本后，从仓库根目录运行下列命令。打开 [本地预览](http://127.0.0.1:8040/) 即可切换两个样例和只读审查，右上方可切换 A / B。打开 [自动测试](http://127.0.0.1:8040/tests.html) 检查主流程。

```sh
python3 -m http.server 8040 --bind 127.0.0.1 --directory experiments/workbench
```

## 使用边界

- 实际设计由宿主 AI 助手执行。只运行命令行程序会创建私有工作记录或核对材料，不会自动设计、抓取或部署网站。
- [从零设计](workflows/create.md) / [老站升级](workflows/upgrade.md) / [只审查](workflows/audit.md) 分别处理不同权限。只有网址时可制作独立候选。原站接入需要源码和相应权限。
- 品牌页检查开场、中段证据、结尾和行动。工具页检查输入、结果、错误和恢复。B2B 检查选型、规格、询价与恢复。桌面和手机必须分别观察。
- 本地检查可发现缺图、截图损坏、像素重复、尺寸异常、构建变更和旧版本记录。审美仍需要查看实际页面并独立评审。未获得明确授权时不能发布客户网站。
- 示例使用自制图案、内部色号和虚构包装，属于技术与流程样例。所有私有资料都应保留在客户项目的非公开目录。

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
