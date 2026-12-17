import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function valid(s) {
  return s?.version === 1 && Number.isInteger(s.width) && s.width > 0 &&
    Number.isFinite(s.overflow) && s.overflow >= 0 &&
    ['title', 'lang', 'robots'].every(k => typeof s[k] === 'string') &&
    ['page', 'canonical'].every(k => s[k] === null || typeof s[k] === 'string') &&
    ['links', 'forms', 'unnamed'].every(k => Array.isArray(s[k]) && s[k].every(v => typeof v === 'string'));
}

function removed(before, after) {
  const remaining = [...after];
  return before.filter(value => {
    const index = remaining.indexOf(value);
    if (index < 0) return true;
    remaining.splice(index, 1);
    return false;
  });
}

export function compare(before, after) {
  if (!valid(before) || !valid(after)) throw Error('Expected two version 1 snapshots from snapshot.js');
  const changes = [];
  for (const key of ['width', 'page', 'title', 'lang', 'canonical', 'robots']) {
    if (before[key] !== after[key]) changes.push({key, before: before[key], after: after[key]});
  }
  for (const key of ['links', 'forms']) {
    const missing = removed(before[key], after[key]);
    const added = removed(after[key], before[key]);
    if (missing.length || added.length) changes.push({key, missing, added});
  }
  if (after.overflow > 0) changes.push({key: 'horizontal-overflow-px', value: after.overflow});
  if (after.unnamed.length) changes.push({key: 'check-accessible-names', value: after.unnamed});
  return {
    needs_review: changes.length > 0, changes,
    scope: 'Local structural comparison. Verify behavior, parameters, analytics, accessibility and rendering manually.'
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw Error('Usage: node scripts/compare.mjs before.json after.json');
    const result = compare(...process.argv.slice(2).map(path => JSON.parse(readFileSync(path, 'utf8'))));
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.needs_review ? 2 : 0;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
