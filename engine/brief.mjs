import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function index(path, key) {
  const [header, ...rows] = readFileSync(new URL(path, import.meta.url), 'utf8')
    .trimEnd().split(/\r?\n/).map(line => line.split('\t'));
  const records = new Map();
  for (const row of rows) {
    const data = Object.fromEntries(header.map((field, i) => [field, row[i]]));
    if (row.length !== header.length || !data[key] || records.has(data[key])) {
      throw Error('Invalid or duplicate ' + key + ' in ' + path);
    }
    records.set(data[key], data);
  }
  return records;
}

export function brief(industry, locale) {
  const industries = index('../industry-research/profiles.tsv', 'id');
  const markets = index('../cultural-aesthetics/locale-index.tsv', 'locale');
  const profile = industries.get(industry);
  const market = markets.get(locale);
  if (!profile) throw Error('Choose an industry ID from ' + [...industries.keys()].join(', '));
  if (!market) throw Error('Choose a locale from ' + [...markets.keys()].join(', '));
  return [
    '# ' + profile.industry + ' · ' + market.market + ' (' + market.locale + ')',
    '',
    '以下是待验证的设计假设。请用项目资料核实，不能作为客户事实或审查结论。',
    '',
    '- 用户任务建议 — ' + profile.primary_job,
    '- 页面顺序建议 — ' + profile.page_sequence,
    '- 需要的业务证据 — ' + profile.proof,
    '- 关键功能检查 — ' + profile.critical_qa,
    '- 本地化检查 — ' + market.validation_focus,
    '- 涉及金额时核对币种 — ' + market.currency,
    '- 市场资料状态 — ' + market.evidence_or_status,
    '',
    '来源为 industry-research/profiles.tsv (' + industry + ') 和 cultural-aesthetics/locale-index.tsv (' + locale + ')。',
    '行业详解见 industry-research/' + profile.group + '.md。'
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw Error('Usage: node engine/brief.mjs <industry-id> <locale>');
    console.log(brief(...process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
