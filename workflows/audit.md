# 只读网站审查

适用于“看看这个页面有什么问题”。只在本地保存证据和意见。不要修改页面、提交表单、点击同意、代办订单或发布。报告完成只说明本次范围已记录，不能作为设计获批或功能通过的依据。

## 1. 确认任务并采集

从项目上下文确定目标用户、地区、关键任务和页面范围。需要行业提示时运行 `node engine/brief.mjs packaging en-US`，用真实业务资料核对建议。每个页面每次采集使用一个新目录，防止覆盖旧证据。采集需要已有的 Puppeteer 与兼容浏览器，后续步骤只需要 Node.js。

```sh
run=.global-design-runs/home-01
node quality-assurance/live-capture.mjs https://example.com/ "$run"
node engine/audit.mjs init "$run"
node engine/audit.mjs report "$run/audit.json"
```

请替换为获准查看的公开页面。首次输出为草稿，退出码 2 正常。若采集失败且没有 report.json，请记录原因，保留可用材料并按下文手工整理有限结论。不要补造截图。其他采集格式需手工审查。

## 2. 对照原图填写 audit.json

原样保留 mode、target、revision。填写 audience、locale、primary_job、scope、reviewer、summary 和 limitations。注明未测流程和关键假设。匿名登录前页面不能说明登录后体验。若做同业比较，按[操作合同](operating-contract.md)另收集三家可比站点的双端资料。

逐一打开 1440 和 390 的首屏及整页 PNG，填写 views 中对应的 observation 与 status。核对首屏是否讲清服务、主操作能否找到、图片角色与裁切、正文层次、换行、移动端阅读顺序。完整看过且无关键遮挡才填 observed。遇到遮挡、骨架屏、未加载的关键媒体时标 partial 并写明局限。脚本的溢出、图片和请求提示只用于定位，报告不会把这些提示自动列为缺陷。

将问题逐条填入 findings。以下为虚构格式示例。

```json
{
  "id": "F1",
  "kind": "observed",
  "severity": "major",
  "viewport": 390,
  "region": "产品规格表",
  "evidence": "390-full.png 中材料列挡住了尺寸列的单位。",
  "impact": "买家无法核对毫米与英寸。",
  "fix": "让材料名换行，保持数值与单位同行。",
  "acceptance_test": "在 390px 重看最长材料名，确认每个数值及单位完整可见。",
  "owner": "前端",
  "status": "open"
}
```

- kind 取 observed 或 inferred，推断要写出依据和验证方法。不要从截图推算转化率。
- severity 取 blocker、major 或 minor。viewport 使用数字 1440 或 390。每个 id 唯一。
- 确实未发现问题时保留空数组，填写 no_findings_reason 说明检查范围和判断依据。审查可以有未修复的严重问题。

## 3. 校验并交付

```sh
node engine/check.mjs "$run/audit.json"
node engine/audit.mjs report "$run/audit.json" > "$run/review.md"
```

检查器读取同目录的 report.json 和四张 PNG，核对采集记录摘要、请求与最终地址、HTTP 状态、两种视口、PNG 标识、首屏尺寸和文件 SHA-256。重定向时先确认目的地，再用最终地址重新采集。摘要只检测文件变化，不能证明来源或判断画面质量。更换采集记录后新建审查，保留旧版本。初始化不会覆盖已有 audit.json。

退出码 0 表示 audit_ready，2 表示仍有缺口，1 表示调用或输入错误。可交付明确标注局限的草稿。审查永远不会使 preview_ready 或 release_ready 变为 true。若用户另行要求实施改版，创建独立的[改版记录](upgrade.md)，沿用可核实的发现。

请把原始证据留在项目本地。分享前检查网址参数、页面文字及截图中的隐私信息和素材权限。
