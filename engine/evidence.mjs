import {createHash} from 'node:crypto';
import {lstatSync, readFileSync} from 'node:fs';
import {join} from 'node:path';

export const filled = value => typeof value === 'string' && value.trim().length > 0;
export const widths = [1440, 390];

export function publicURL(value) {
  if (!filled(value) || !/^https?:\/\//i.test(value)) return null;
  try {
    const url = new URL(value);
    if (url.username || url.password) return null;
    url.hash = '';
    return url;
  } catch {
    return null;
  }
}

function localFile(dir, name) {
  const path = join(dir, name);
  if (!lstatSync(path).isFile()) throw Error('Expected a regular file');
  return readFileSync(path);
}

const sha = bytes => createHash('sha256').update(bytes).digest('hex');

export function readCapture(dir) {
  const bytes = localFile(dir, 'report.json');
  const report = JSON.parse(bytes);
  if (!publicURL(report?.requested) || !Array.isArray(report.rows)) {
    throw Error('Expected report.json from quality-assurance/live-capture.mjs');
  }
  return {report, revision: sha(bytes)};
}

// Only inspect the collector's fixed filenames. Never open URLs or paths supplied by a report.
export function verifyCapture(dir, run) {
  const errors = [];
  let capture;
  try {
    capture = readCapture(dir);
  } catch {
    return ['Missing or invalid live-capture report.json beside the audit.'];
  }
  const {report, revision} = capture;
  if (revision !== run.revision || report.requested !== run.target) {
    errors.push('Report or target changed. Start a fresh review for this capture.');
  }
  for (const width of widths) {
    const rows = report.rows.filter(row => row?.width === width);
    if (rows.length !== 1) {
      errors.push('Expected exactly one capture at ' + width + 'px.');
      continue;
    }
    const [row] = rows;
    if (row.requested !== report.requested || row.final !== report.requested ||
        !Number.isInteger(row.http) || row.http < 200 || row.http >= 300 ||
        !filled(row.date) || !Number.isFinite(Date.parse(row.date)) || row.error) {
      errors.push(width + 'px capture incomplete or redirected. Inspect and recapture the intended URL.');
    }
    for (const [key, suffix] of [['capture', 'viewport'], ['full', 'full']]) {
      const name = width + '-' + suffix + '.png';
      try {
        const bytes = localFile(dir, name);
        if (row[key]?.file !== name || row[key]?.sha256 !== sha(bytes) ||
            bytes.length < 33 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
            bytes.toString('ascii', 12, 16) !== 'IHDR' ||
            (key === 'capture' && (bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== row.height))) {
          errors.push(name + ' does not match its PNG evidence record.');
        }
      } catch {
        errors.push('Missing or unreadable ' + name);
      }
    }
  }
  return errors;
}
