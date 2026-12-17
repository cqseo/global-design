import {readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {evaluateAudit, severities} from './audit-review.mjs';
import {filled, readCapture, widths} from './evidence.mjs';

function start(dir) {
  const {report, revision} = readCapture(dir);
  const draft = {
    mode: 'audit', target: report.requested, revision,
    audience: '', locale: '', primary_job: '', scope: '',
    views: Object.fromEntries(widths.map(width => [width, {status: 'pending', observation: ''}])),
    reviewer: '', summary: '', limitations: '', findings: [], no_findings_reason: ''
  };
  const path = join(dir, 'audit.json');
  writeFileSync(path, JSON.stringify(draft, null, 2) + '\n', {flag: 'wx', mode: 0o600});
  console.log(path);
}

// A report can contain untrusted page text. Render fields as single-line plain text.
function plain(value) {
  if (!filled(value)) return '待补充';
  return value.trim().replace(/\s+/g, ' ')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/[\\`*_{}[\]()#+!|~]/g, '\\$&');
}

function diagnostics(row) {
  const checks = [];
  const dom = row.dom;
  if (dom?.scrollWidth > dom?.viewport?.width) {
    checks.push('核对横向溢出，文档宽 ' + Number(dom.scrollWidth) + 'px，视口宽 ' + Number(dom.viewport.width) + 'px');
  }
  if (Array.isArray(dom?.images)) {
    const count = dom.images.filter(image => image?.loaded === false).length;
    if (count) checks.push('首次采样有 ' + count + ' 张图片未就绪，需排除延迟加载');
  }
  if (Array.isArray(row.pageErrors) && row.pageErrors.length) checks.push('页面报错 ' + row.pageErrors.length + ' 条');
  if (Array.isArray(row.failedRequests) && row.failedRequests.length) checks.push('请求失败 ' + row.failedRequests.length + ' 次');
  return checks.map(text => '- 待复核 — ' + text);
}

function render(run, dir) {
  if (run?.mode !== 'audit') throw Error('Expected a read-only audit manifest');
  const result = evaluateAudit(run, dir);
  const lines = [
    '# 网站只读审查' + (result.audit_ready ? '' : '（草稿，证据或记录不完整）'),
    '', '本报告只记录审查结果，不代表视觉验收或发布许可。', '',
    '- 网址 — ' + plain(run.target), '- 审查范围 — ' + plain(run.scope),
    '- 受众与地区 — ' + plain(run.audience) + ' · ' + plain(run.locale),
    '- 主要任务 — ' + plain(run.primary_job), '- 审查人 — ' + plain(run.reviewer),
    '- 采集记录 SHA-256 — ' + plain(run.revision),
    '', '## 结论与局限', '', plain(run.summary), '', plain(run.limitations)
  ];
  if (!result.audit_ready) {
    lines.push('', '## 待补充', '', ...result.failures.map(f => '- ' + f.stage + ' — ' + plain(f.message)));
  }
  let report;
  try {
    const capture = readCapture(dir);
    if (capture.revision === run.revision && capture.report.requested === run.target) report = capture.report;
  } catch {
    // Missing files already block completion. Keep the review notes available in a draft.
  }
  for (const width of widths) {
    const row = report?.rows.find(item => item?.width === width);
    const view = run.views?.[width];
    lines.push('', '## ' + width + 'px · ' + plain(view?.status), '', plain(view?.observation), '');
    if (row) {
      lines.push('- 采集时间 — ' + plain(row.date), '- 最终地址 — ' + plain(row.final),
        '- 截图文件 — ' + width + '-viewport.png / ' + width + '-full.png', ...diagnostics(row));
    }
  }
  const findings = Array.isArray(run.findings) ? run.findings.filter(Boolean) : [];
  if (!findings.length) lines.push('', '## 未记录问题的原因', '', plain(run.no_findings_reason));
  for (const [kind, title] of [['observed', '观察到的问题'], ['inferred', '有待验证的推断']]) {
    const items = findings.filter(f => f.kind === kind);
    if (!items.length) continue;
    lines.push('', '## ' + title);
    items.sort((a, b) => severities.indexOf(a.severity) - severities.indexOf(b.severity));
    for (const f of items) {
      lines.push('', '### ' + [f.id, f.severity, f.region].map(plain).join(' · '), '',
        '- 证据（' + (widths.includes(f.viewport) ? f.viewport + 'px' : '待补视口') + '） — ' + plain(f.evidence),
        '- 用户影响 — ' + plain(f.impact), '- 建议 — ' + plain(f.fix),
        '- 复测方法 — ' + plain(f.acceptance_test), '- 负责人及状态 — ' + plain(f.owner) + ' · ' + plain(f.status));
    }
  }
  console.log(lines.join('\n'));
  return result.audit_ready ? 0 : 2;
}

try {
  const [command, path, ...extras] = process.argv.slice(2);
  if (!path || extras.length || !['init', 'report'].includes(command)) {
    throw Error('Usage: node engine/audit.mjs init <capture-dir> | report <audit.json>');
  }
  if (command === 'init') start(path);
  else process.exitCode = render(JSON.parse(readFileSync(path, 'utf8')), dirname(path));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
