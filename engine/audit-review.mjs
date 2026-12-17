import {filled, publicURL, verifyCapture, widths} from './evidence.mjs';

export const auditRoute = {
  mode: 'audit', lead: null, review: 'read-only', workflow: 'workflows/audit.md'
};
export const severities = ['blocker', 'major', 'minor'];
export const findingFields = ['id', 'region', 'evidence', 'impact', 'fix', 'acceptance_test', 'owner', 'status'];

export function evaluateAudit(run, dir) {
  const failures = [];
  const add = (stage, message) => failures.push({stage, message});
  if (!publicURL(run.target)) add('intake', 'Expected an HTTP(S) target without embedded credentials.');
  for (const key of ['audience', 'locale', 'primary_job', 'scope', 'revision']) {
    if (!filled(run[key])) add('intake', 'Missing ' + key);
  }
  const problems = dir ? verifyCapture(dir, run) : ['Audit requires a local evidence directory.'];
  for (const message of problems) add('research', message);
  for (const width of widths) {
    const view = run.views?.[width];
    if (view?.status !== 'observed' || !filled(view.observation)) {
      add('research', 'Inspect both ' + width + 'px screenshots and record unobscured observations.');
    }
  }

  for (const key of ['reviewer', 'summary', 'limitations']) {
    if (!filled(run[key])) add('critique', 'Missing ' + key);
  }
  if (!Array.isArray(run.findings) || (!run.findings.length && !filled(run.no_findings_reason))) {
    add('critique', 'Supply findings or explain the absence of findings in the reviewed scope.');
  } else {
    const ids = new Set();
    for (const [i, finding] of run.findings.entries()) {
      const id = filled(finding?.id) && finding.id.trim();
      if (!id || ids.has(id) || !severities.includes(finding.severity) ||
          !widths.includes(finding.viewport) || !['observed', 'inferred'].includes(finding.kind) ||
          !findingFields.every(key => filled(finding[key]))) {
        add('critique', 'Incomplete, invalid or duplicate finding at index ' + i);
      }
      ids.add(id);
    }
    if (run.findings.length && filled(run.no_findings_reason)) {
      add('critique', 'Clear no_findings_reason when reporting findings.');
    }
  }
  return {
    route: auditRoute, next: failures[0]?.stage ?? 'audit-complete',
    audit_ready: failures.length === 0, preview_ready: false, release_ready: false,
    failures, notice: 'Read-only report completeness. No design approval, publication or live actions.'
  };
}
