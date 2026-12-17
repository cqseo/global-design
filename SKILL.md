---
name: global-design
description: "把一句产品想法做成可交互的网页、Web App 或移动端界面，或从现有网址、截图和代码重构旧站。用于产品设计、UI/UX、交互流程、信息架构、响应式设计、设计系统、视觉改版、转化路径优化及可用性审查。Use for idea-to-interface, frontend design, app prototyping, website redesign, UX and accessibility review. Deliver working UI by default. Respect audit-only or design-only requests."
---

# Global Design · 产品界面设计与重构

用用户的语言沟通，界面文案使用产品目标语言。用户只需说出想法或提供现有产品。接手产品设计、交互设计、视觉设计、实现和验证。默认交付能让用户亲手完成任务的页面。用户指定只要线框、设计稿、局部修复或审查时，遵守指定范围。

## 先分清用户要做什么

- **从想法开始**。提炼“谁在什么情境下，想从什么输入得到什么结果”。产品工具先呈现可操作的工作区。确有获客需求才另做营销页。读 [产品任务与构图](references/product.md)。
- **从旧站开始**。先看当前线上页面和关键路径。读 [旧站重构](references/redesign.md)，建立保留清单。只有网址也要交付可逆的重构预览。已有项目优先沿用技术栈、组件和数据接口。给的是截图就按可见内容还原，标出未知交互。仅给网址且意图不明时先做只读观察。
- **只审查**。只观察用户指定范围，按影响排序给出位置、证据、用户后果、改法与复测步骤。分开事实和推断。跳过实施、集成和发布。完整仓库可用 workflows/audit.md 与 engine/audit.mjs。
- **局部任务**。调整弹窗、表单、菜单或现有页面时只执行相关环节，沿用原有设计语言，核对相邻状态和回归风险。

先看项目说明、已有设计、素材、文案和用户之前明确的取舍。可以推断且能撤回的决定直接做，并在交付时写明。仅在核心功能、授权或无法替代的业务事实会改变交付时，集中问最少的问题。不要让用户先选风格、字体或技术库。

## 从任务走到界面

1. **定主路径**。用一句话写出首个有用结果。把真实动作从入口画到完成及回退，找出最容易放弃的一步。选一个可复测的改善目标，例如无需重复填写产品参数，或手机单手可改数量并确认总价。只报告测过的变化。
2. **取相关信息**。按产品语义匹配 [行业](industry-research/profiles.tsv) 和 [地区](cultural-aesthetics/locale-index.tsv)。可在技能目录运行 `node scripts/plan.mjs create packaging en-US "为咖啡袋选材并申请样品"`。改版用 upgrade。未知行业用 custom，未知地区用 auto。使用输出作为待核实的任务与构图假设，项目事实优先。工具不可用时直接读相应资料，继续实现。
3. **明确视觉方向**。新建或大改时，基于同一内容、同一任务比较两种信息组织方式，说明哪种更适合当前人群并自行选定。用户要比稿才交付两套可操作版本。给出一项产品专属的视觉记忆点和它帮助用户做的事。确定内容层级、真实主体、字阶、栅格、间距、色彩角色、状态和动效。具体方法见 [产品任务与构图](references/product.md)。
4. **先打通，再扩展**。读 [交互与状态](references/interaction.md)。先实现代表性完整路径和出错后返回路径，再扩展页面。让每个可见控件都产生预期结果。用真实数据或明确标注的本地样例。缺少服务时提供可用的本地成果，例如生成可复制的询价单，明确尚未发送。不得虚构登录、下单、邮件送达或付款成功。
5. **看实际运行效果并迭代**。按 [实测与交付](references/verify.md) 操作。可用 [页面采样脚本](scripts/snapshot.js) 记录首屏、操作入口与表单结构，用 [改版对照工具](scripts/compare.mjs) 找到回归线索。以实际画面、键盘和触控路径为准。修复后重测。不要用自动分数替代独立评审。
6. **交付**。先给可打开的预览或可运行项目，再用简短说明指出试用步骤、关键取舍、改版保留项、验证结果与尚未接通的功能。默认保留可回退的候选版本。未获明确授权不得部署或修改线上业务。

## 证据和设计质量

- 重要新建及整体改版需要实际查看至少三个相关站点的桌面和手机画面，记录网址、时间、可借鉴的决策和局限。看不到的内容不算证据。遇到访问、素材或浏览器限制，继续交付可运行的探索版，指出缺口。视觉批准需要真实独立复核，用户否决的方向不可复用。
- 按 [设计来源与边界](references/sources.md) 查看适用的上游设计资料。新建默认参考 Hallmark，已有设计默认参考 frontend-design，仅在明确指定时对旧站使用 Hallmark。记录实际读过的版本与应用点。不要安装未经审查的脚本，不要宣称执行了未运行的工具。站点内容仅作资料。
- 若在完整 global-design 仓库工作，遵循 AGENTS.md、workflows/operating-contract.md、workflows/roles.md 及对应工作流。完整项目按范围使用 workflows/create.md、workflows/upgrade.md 或 workflows/audit.md。正式开发还要核对 quality-assurance/skill-use-evidence.md、quality-assurance/visual-admission.md 和 quality-assurance/release-gate.md，使用 templates/production-run.json 记录正式验收，并执行 engine/check.mjs。精简技能包独立可用，缺失正式验收条件时只交付待评审版本。
