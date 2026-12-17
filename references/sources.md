# 设计来源与适用边界

以下为编写本技能时查阅的上游源码和资料。只提取设计思路，本包没有嵌入这些项目的运行时代码。按项目需要读实际适用段落。版本可追踪，仍须核实当前项目的许可和兼容性。离线时使用本地流程，明确外部资料未复核。

| 来源 | 什么时候看 | 在本产品里做什么 |
|---|---|---|
| [Hallmark](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/SKILL.md) | 新建页面，或用户明确指定它重做已有页面 | 先决定页面要解决的任务、主体与构图，再执行细节检查。遵守上游调用范围 |
| [Frontend Design](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) | 改版或需要产品独特性时 | 用产品实物、操作结果或服务过程组织首屏，检查是否能被无关产品直接替换 |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/a998fdd65285114bf17fd79e608201307db60550/src/ui-ux-pro-max/scripts/design_system.py) | 需求不完整或场景冲突时 | 区分工作区与推广页。合并任务密度、主题、对比度、语言方向时排除相互冲突的建议 |
| [Impeccable](https://github.com/pbakaus/impeccable/blob/e3f7ad851177ad61d699dfcb036a9337c5ba16f6/.agents/skills/impeccable/reference/critique-rubric.md) | 审查真实画面 | 从用户的认知负担入手，检查重复决策、记忆负担和错误恢复，先修最影响任务的点 |
| [React Aria Button](https://github.com/adobe/react-spectrum/blob/5980d3fb08132a7f48cc581c59e2d7b7d1d497fe/packages/react-aria-components/src/Button.tsx) | 操作等待与多输入方式 | 让等待状态可感知，避免重复触发，核对焦点和提交行为。无需引入 React |
| [W3C APG Dialog](https://github.com/w3c/aria-practices/blob/cd214bd34a458293874367971d546c7c08c0e5d7/content/patterns/dialog-modal/dialog-modal-pattern.html) | 弹窗与模态抽屉 | 核对初始焦点、焦点循环、退出和返回路径，按任务合理处理例外 |
