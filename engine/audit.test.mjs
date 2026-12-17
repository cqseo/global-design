import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {evaluate, route} from './check.mjs';
import {brief} from './brief.mjs';

// Synthetic files only. No site access or visual acceptance.
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const png = {
  1440: 'iVBORw0KGgoAAAANSUhEUgAABaAAAAOEAQAAAAB/Nqt/AAAAtUlEQVR42u3BMQEAAADCoPVPbQsvoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAhwF8cgABEVPtFgAAAABJRU5ErkJggg==',
  390: 'iVBORw0KGgoAAAANSUhEUgAAAYYAAANMAQAAAABwFzezAAAAQElEQVR42u3BMQEAAADCoPVPbQ0PoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACANwOk2AABW5wdQgAAAABJRU5ErkJggg=='
};
const finding = {
  id: 'F1', viewport: 390, kind: 'observed', severity: 'major', region: 'Menu',
  evidence: 'Menu clipped', impact: 'Cannot see actions', fix: 'Wrap labels',
  acceptance_test: 'Check last label at 390px', owner: 'Design', status: 'open'
};

function cli(command, ...args) {
  const script = fileURLToPath(new URL(command + '.mjs', import.meta.url));
  return spawnSync(process.execPath, [script, ...args], {encoding: 'utf8', cwd: tmpdir()});
}

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'global-design-'));
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  const path = join(dir, 'audit.json');
  const requested = 'https://example.org/';
  const rows = [1440, 390].map(width => {
    const bytes = Buffer.from(png[width], 'base64');
    function image(suffix) {
      const file = width + '-' + suffix + '.png';
      writeFileSync(join(dir, file), bytes);
      return {file, sha256: sha(bytes)};
    }
    return {
      requested, final: requested, width, height: width === 390 ? 844 : 900, http: 200,
      date: '2026-12-17T04:00:00Z', capture: image('viewport'), full: image('full'),
      dom: {scrollWidth: 1440, viewport: {width}, images: [{loaded: false}]}
    };
  });
  const save = () => {
    const json = JSON.stringify({requested, rows});
    writeFileSync(join(dir, 'report.json'), json);
    return sha(json);
  };
  save();
  const init = cli('audit', 'init', dir);
  assert.equal(init.status, 0, init.stderr);
  const run = JSON.parse(readFileSync(path));
  Object.assign(run, {
    audience: 'Visitors', primary_job: 'Find menu', locale: 'en-US', scope: 'Home',
    reviewer: 'Synthetic fixture', summary: 'Synthetic only', limitations: 'No real site',
    findings: [{...finding}]
  });
  for (const view of Object.values(run.views)) Object.assign(view, {status: 'observed', observation: 'Fixture'});
  return {dir, path, rows, save, run};
}

test('audit stays read-only, even with unrelated production fields', t => {
  const {run, dir, path} = fixture(t);
  assert.equal(route(run).workflow, 'workflows/audit.md');
  run.publish_authorization = {status: 'pass', revision: run.revision, evidence: 'fixture'};
  writeFileSync(path, JSON.stringify(run));
  const checked = cli('check', path);
  assert.equal(checked.status, 0, checked.stderr);
  const result = JSON.parse(checked.stdout);
  assert.equal(result.next, 'audit-complete');
  assert.equal(result.audit_ready, true);
  assert.equal(result.release_ready, false);
  assert.equal(result.preview_ready, false);
  assert.equal(evaluate(run).audit_ready, false);
  assert.equal(evaluate(run, dir).audit_ready, true);
});

test('pending draft exits 2 and init cannot overwrite notes', t => {
  const {dir, path} = fixture(t);
  const draft = cli('audit', 'report', path);
  assert.equal(draft.status, 2);
  assert.match(draft.stdout, /草稿/);
  assert.equal(cli('check', path).status, 2);
  writeFileSync(path, 'existing notes');
  assert.equal(cli('audit', 'init', dir).status, 1);
  assert.equal(readFileSync(path, 'utf8'), 'existing notes');
  assert.equal(cli('check', path).status, 1);
});

test('Markdown separates inference, prioritizes blockers and flags diagnostic hints', t => {
  const {run, path} = fixture(t);
  run.findings.push({...finding, id: 'F2', severity: 'blocker'}, {...finding, id: 'F3', kind: 'inferred'});
  run.summary = '<img src="example">\n# Fake title';
  writeFileSync(path, JSON.stringify(run));
  const {status, stdout} = cli('audit', 'report', path);
  assert.equal(status, 0);
  assert.ok(stdout.includes('F2') && stdout.indexOf('F2') < stdout.indexOf('F1'));
  assert.match(stdout, /有待验证的推断[\s\S]*F3/);
  assert.match(stdout, /横向溢出/);
  assert.match(stdout, /延迟加载/);
  assert.match(stdout, /&lt;img/);
  assert.doesNotMatch(stdout, /<img|\n# Fake/);
});

test('missing capture, changed PNG and stale report fail even with complete notes', t => {
  const {run, dir, path} = fixture(t);
  writeFileSync(path, JSON.stringify(run));
  const file = join(dir, '390-full.png');
  const original = readFileSync(file);
  rmSync(file);
  assert.equal(evaluate(run, dir).next, 'research');
  writeFileSync(file, Buffer.concat([original, Buffer.from('changed')]));
  assert.equal(cli('audit', 'report', path).status, 2);
  writeFileSync(file, original);
  assert.equal(evaluate(run, dir).audit_ready, true);
  run.revision = 'older-report';
  assert.equal(evaluate(run, dir).next, 'research');
});

test('reject incomplete or ambiguous captures with matching report hashes', t => {
  const {run, dir, rows, save} = fixture(t);
  const original = structuredClone(rows);
  for (const mutate of [
    r => r.pop(), r => r.push(r[0]), r => r[0].http = 404,
    r => r[0].final += 'moved', r => r[1].error = 'timeout',
    r => r[0].date = 'unknown', r => r[0].capture.file = '../other.png',
    r => r[0].capture = r[1].capture, r => r[1].height = 900
  ]) {
    rows.splice(0, rows.length, ...structuredClone(original));
    mutate(rows);
    run.revision = save();
    assert.equal(evaluate(run, dir).next, 'research', String(mutate));
  }
});

test('partial views and malformed findings block, clean scopes need an explanation', t => {
  const {run, dir} = fixture(t);
  run.views[390].status = 'partial';
  assert.equal(evaluate(run, dir).next, 'research');
  run.views[390].status = 'observed';
  for (const findings of [[], [null], [finding, finding], [{...finding, viewport: 400}],
    [{...finding, kind: 'unknown'}], [{...finding, severity: 'ok'}], [{...finding, impact: ' '}]]) {
    run.findings = findings;
    assert.equal(evaluate(run, dir).next, 'critique');
  }
  run.findings = [];
  run.no_findings_reason = 'Task reachable in both synthetic views.';
  assert.equal(evaluate(run, dir).audit_ready, true);
  run.findings.push(finding);
  assert.equal(evaluate(run, dir).next, 'critique');
});

test('brief resolves repository data from another directory and rejects unknown keys', () => {
  const result = cli('brief', 'packaging', 'en-US');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /sample\/RFQ/);
  assert.match(result.stdout, /professional-b2b.md/);
  assert.match(brief('seo-utility', 'ja-JP'), /JPY/);
  assert.throws(() => brief('unknown', 'en-US'), /industry ID/);
  assert.throws(() => brief('spa', 'unknown'), /locale/);
});

test('every indexed industry and locale can be paired', () => {
  function keys(path, column) {
    return readFileSync(new URL(path, import.meta.url), 'utf8').trimEnd().split(/\r?\n/)
      .slice(1).map(row => row.split('\t')[column]);
  }
  const industries = keys('../industry-research/profiles.tsv', 1);
  const locales = keys('../cultural-aesthetics/locale-index.tsv', 0);
  assert.ok(industries.length && locales.length);
  for (const industry of industries) {
    for (const locale of locales) {
      const result = brief(industry, locale);
      assert.ok(result.includes('(' + industry + ')') && result.includes('(' + locale + ')'));
      assert.doesNotMatch(result, /undefined/);
    }
  }
});
