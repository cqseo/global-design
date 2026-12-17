// Derive working hypotheses from the local catalogs. No requests or file writes.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function lookup(path, key, value, fallback) {
  if (value === fallback) return null;
  const rows = readFileSync(new URL(path, import.meta.url), 'utf8')
    .trimEnd().split(/\r?\n/).map(line => line.split('\t'));
  const header = rows.shift();
  const index = header.indexOf(key);
  const row = rows.find(fields => fields[index] === value);
  if (!row) throw Error('Unknown ' + key + '. Use ' + fallback + ' or ' + rows.map(r => r[index]).join(', '));
  return Object.fromEntries(header.map((field, i) => [field, row[i]]));
}

// Each pair changes the first decision and the information order, keeping the outcome fixed.
const patterns = {
  tool: ['输入与结果同屏，编辑后就地重算', '先操作示例结果，再替换数据', '无效输入 → 保留内容 → 修正后重试 → 核对输出与单位'],
  editor: ['画布为主，选择内容后出现局部操作', '按创作目标分步设置，全程预览', '修改 → 撤销 → 重做 → 导出并打开实际文件'],
  dashboard: ['按影响列出待处理项，选中后展开上下文', '先看趋势，按时间或维度钻取明细', '切换筛选 → 无结果 → 清除条件 → 查看详情 → 返回保留位置'],
  procurement: ['先选应用场景，逐步筛选方案与规格', '直接按型号定位实物，参数对照后带入询价', '更改规格 → 查看摘要 → 纠错后保留型号与数量 → 核对询价草稿'],
  store: ['从可比较的商品列表开始，快速筛选', '用实物细节说明差异，再选变体', '选择不可用组合 → 看替代项 → 改数量 → 核对总价和状态'],
  visit: ['从需求与服务内容开始，选项目再看安排', '先定位地点或可用时段，再选符合条件的服务', '选项目 → 更改条件 → 无可用项时退回 → 核对联系或预约入口'],
  content: ['先给核心答案与来源，渐进展开背景', '先按主题检索，再从目录定位内容', '查找 → 无结果时修改关键词 → 进入详情 → 返回原位置'],
  general: ['先呈现可执行的主操作，再按需给出依据', '用真实结果样例解释价值，再引导用户定制', '开始 → 输入有误 → 保留进度修正 → 核对结果 → 回到可编辑状态']
};

function select(profile, task) {
  if (/编辑器|画布|editor\b|canvas\b/i.test(task)) return 'editor';
  if (/仪表盘|数据看板|管理后台|dashboard\b/i.test(task)) return 'dashboard';
  if (/计算器|转换器|压缩工具|在线工具|calculator\b|converter\b/i.test(task)) return 'tool';
  if (/询价|打样|采购|\bRFQ\b/i.test(task)) return 'procurement';
  const id = profile?.id;
  if (['analytics', 'logistics'].includes(id)) return 'dashboard';
  if (id === 'creator-tools') return 'editor';
  if (['seo-utility', 'calendar', 'personality-tests', 'finance-tool', 'developer-tools'].includes(id)) return 'tool';
  if (['manufacturing', 'packaging', 'industrial-equipment'].includes(id)) return 'procurement';
  if (['clinic', 'hotel', 'event'].includes(id) || profile?.group === 'local-services') return 'visit';
  if (profile?.group === 'commerce') return 'store';
  if (['news-media', 'health-info', 'education', 'government'].includes(id)) return 'content';
  return 'general';
}

export function plan(mode, industry, locale, task) {
  if (!['create', 'upgrade'].includes(mode) || !task?.trim()) {
    throw Error('Usage: node scripts/plan.mjs <create|upgrade> <industry-id|custom> <locale|auto> "primary task"');
  }
  const profile = lookup('../industry-research/profiles.tsv', 'id', industry, 'custom');
  const market = lookup('../cultural-aesthetics/locale-index.tsv', 'locale', locale, 'auto');
  const [a, b, recovery] = patterns[select(profile, task)];
  return [
    mode === 'upgrade' ? '旧站重构 · 先保留路由、表单、业务数据、搜索与埋点契约' : '新产品 · 先实现最短可用流程',
    '主任务 — ' + task.trim(),
    '以下为待验证建议，请用用户的任务、实际文案和素材校正。',
    ...(profile ? ['行业线索 — ' + profile.industry + ' · ' + profile.primary_job,
      '信息顺序参考 — ' + profile.page_sequence, '证据 — ' + profile.proof,
      '行业复测 — ' + profile.critical_qa] : ['自定义产品 — 从给定任务确定信息顺序和证据']),
    ...(market ? ['本地化 — ' + market.market + ' · ' + market.validation_focus,
      '市场资料状态 — ' + market.evidence_or_status] : ['语言与地区待按产品核实，不能推断币种或收费']),
    '构图 A — ' + a, '构图 B — ' + b,
    '选择依据 — 对比第一次操作的难度与熟练用户的效率，标明取舍。',
    '交互复测 — ' + recovery,
    '交付 — 可操作页面、试用路径、桌面和手机验证、未接通项' + (mode === 'upgrade' ? '、改版前后差异与回退点' : '')
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [mode, industry, locale, ...words] = process.argv.slice(2);
    console.log(plan(mode, industry, locale, words.join(' ')));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
