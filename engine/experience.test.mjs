// Synthetic DOM records exercise the browser expression without network access or page interaction.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = process.env.GD_SKILL_ROOT
  ? pathToFileURL(process.env.GD_SKILL_ROOT + '/') : new URL('../', import.meta.url);
const {plan} = await import(new URL('scripts/plan.mjs', root));
const {compare} = await import(new URL('scripts/compare.mjs', root));
const source = readFileSync(new URL('scripts/snapshot.js', root), 'utf8');

function snapshot() {
  const location = new URL('https://example.org/bags');
  const document = {
    baseURI: location.href, title: 'Products', documentElement: {lang: 'en', scrollWidth: 390},
    querySelector: selector => selector.includes('canonical') ? {href: location.href} : null,
    querySelectorAll: selector => selector === 'a[href]' ? [
      {href: '/sample?product=secret&campaign=sample#form'}, {href: 'https://other.example/help'},
      {href: '/sample?campaign=x&product=abc#form'}, {href: 'javascript:void(0)'}
    ] : [
      {getClientRects: () => [1], localName: 'button', id: 'save', getAttribute: () => '', querySelector: () => null},
      {getClientRects: () => []}
    ],
    forms: [{action: '/submit', method: 'post', enctype: 'multipart/form-data', elements: [
      {name: 'email', type: 'email', localName: 'input', required: true, value: 'private@example.org'},
      {name: 'product_id', type: 'hidden', localName: 'input', value: 'opaque'}
    ]}]
  };
  return JSON.parse(JSON.stringify(runInNewContext(source, {
    document, location, URL, innerWidth: 390, getComputedStyle: () => ({visibility: 'visible'})
  })));
}

test('all profile and locale pairs yield two directions, recovery and a named task', () => {
  const keys = (path, index) => readFileSync(new URL(path, root), 'utf8').trim().split(/\r?\n/)
    .slice(1).map(row => row.split('\t')[index]);
  const locales = keys('cultural-aesthetics/locale-index.tsv', 0);
  for (const industry of keys('industry-research/profiles.tsv', 1)) {
    for (const locale of locales) {
      const result = plan('create', industry, locale, 'demo');
      assert.match(result, /主任务 — demo[\s\S]*构图 A[\s\S]*构图 B[\s\S]*交互复测/);
      assert.doesNotMatch(result, /undefined/);
    }
  }
});

test('route by task even inside an industry, keep unknown markets open', () => {
  assert.match(plan('upgrade', 'packaging', 'en-US', '采购'), /保留路由[\s\S]*询价/);
  assert.match(plan('create', 'packaging', 'auto', '制作包装编辑器'), /画布/);
  assert.match(plan('create', 'custom', 'auto', '数据看板'), /待处理项/);
  assert.throws(() => plan('audit', 'spa', 'en-US', 'book'));
  assert.throws(() => plan('upgrade', 'spa', 'unknown', 'book'));
});

test('sample captures destinations and field contracts while omitting submitted values', () => {
  const data = snapshot();
  assert.deepEqual(data.links, ['/sample?campaign&product#form', 'https://other.example/help']);
  assert.deepEqual(data.unnamed, ['button#save']);
  assert.match(data.forms[0], /product_id/);
  assert.doesNotMatch(JSON.stringify(data), /secret|private@|opaque|javascript:/);
});

test('old-site comparison flags removals, duplicate forms, SEO changes and layout risks', () => {
  const old = snapshot();
  old.forms.push(old.forms[0]);
  const revised = snapshot();
  revised.links.pop();
  revised.robots = 'noindex';
  revised.overflow = 28;
  const result = compare(old, revised);
  assert.deepEqual(result.changes.map(row => row.key),
    ['robots', 'links', 'forms', 'horizontal-overflow-px', 'check-accessible-names']);
  assert.equal(result.changes[2].missing.length, 1);
  assert.throws(() => compare({}, {}));
});

test('compare CLI distinguishes no differences, review and invalid input', t => {
  const dir = mkdtempSync(join(tmpdir(), 'gd-flow-'));
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  const script = fileURLToPath(new URL('scripts/compare.mjs', root));
  const data = snapshot();
  data.unnamed = [];
  const run = () => spawnSync(process.execPath, [script, 'a.json', 'b.json'], {cwd: dir});
  writeFileSync(join(dir, 'a.json'), JSON.stringify(data));
  assert.equal(run().status, 1);
  writeFileSync(join(dir, 'b.json'), JSON.stringify(data));
  assert.equal(run().status, 0);
  data.forms = [];
  writeFileSync(join(dir, 'b.json'), JSON.stringify(data));
  assert.equal(run().status, 2);
});
