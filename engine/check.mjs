import {readFileSync} from 'node:fs';
import {dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {evaluateAudit, auditRoute} from './audit-review.mjs';
import {filled, publicURL} from './evidence.mjs';

const list = value => Array.isArray(value) ? value : [];
const normalized = value => filled(value) ? value.trim().toLowerCase() : '';
const stages = ['intake', 'research', 'direction', 'prototype', 'critique', 'integration', 'release'];

export function route({mode, requested_skill}) {
  if (mode === 'audit') return auditRoute;
  let lead = null;
  if (mode === 'upgrade') lead = requested_skill === 'hallmark' ? 'hallmark' : 'frontend-design';
  if (mode === 'create') lead = requested_skill === 'frontend-design' ? 'frontend-design' : 'hallmark';
  return {mode, lead, review: 'impeccable', workflow: lead ? 'workflows/' + mode + '.md' : null};
}

function pairedViews(record) {
  return filled(record?.desktop) && filled(record.mobile) && record.desktop.trim() !== record.mobile.trim();
}

function referenceCount(references) {
  // Different pages, query strings and www aliases on one host count once.
  const hosts = new Set();
  for (const ref of list(references)) {
    const url = publicURL(ref?.url);
    if (!url || ref.status !== 'observed' || !filled(ref.observation) || !pairedViews(ref) ||
        !filled(ref.captured_at) || !Number.isFinite(Date.parse(ref.captured_at))) continue;
    hosts.add(url.hostname.replace(/^www[.]/, '').replace(/[.]$/, ''));
  }
  return hosts.size;
}

export function evaluate(run, dir) {
  if (run.mode === 'audit') return evaluateAudit(run, dir);
  const failures = [];
  const add = (stage, message) => failures.push({stage, message});
  const current = item => filled(run.revision) && item?.revision === run.revision &&
    item.status === 'pass' && filled(item.evidence);
  const selected = route(run);

  if (!selected.lead) add('intake', 'Choose upgrade, create or audit explicitly.');
  for (const key of ['target', 'audience', 'locale', 'primary_job', 'brand_truth', 'scope']) {
    if (!filled(run[key])) add('intake', 'Missing ' + key);
  }
  if (!filled(run.revision)) add('intake', 'Missing candidate revision.');
  if (run.mode === 'upgrade' && !current(run.baseline)) {
    add('research', 'Capture incumbent desktop/mobile and route/function baseline for this revision.');
  }
  if (referenceCount(run.references) < 3) {
    add('research', 'Need three distinct observed visual references, desktop and mobile evidence with notes.');
  }

  const appliedLead = list(run.skills).some(skill => skill?.id === selected.lead &&
    filled(skill.revision) && filled(skill.path) && filled(skill.guidance) && skill.status === 'read');
  if (!appliedLead) add('direction', "Read the routed lead's actual pinned source and record applied guidance.");
  const concepts = list(run.concepts).filter(concept =>
    ['id', 'composition', 'subject', 'rationale', 'assets'].every(key => filled(concept?.[key])));
  const distinct = key => new Set(concepts.map(concept => normalized(concept[key]))).size;
  if (distinct('id') < 2 || distinct('composition') < 2) {
    add('direction', 'Compare two content-led compositions, not recolors.');
  }
  if (!concepts.some(concept => concept.id === run.selected_concept) || !filled(run.selection_reason)) {
    add('direction', 'Select a concept with a reason tied to the brief.');
  }
  if (!current(run.asset_review)) add('direction', 'Verify asset provenance, relevance, crop and rights.');
  if (!current(run.design_plan)) add('direction', 'Record revision-specific DESIGN.md and tokens.');
  if (!current(run.prototype) || !pairedViews(run.prototype) || !filled(run.prototype.url_or_file)) {
    add('prototype', 'Need runnable prototype and actual desktop/mobile captures.');
  }

  const review = run.critique;
  if (!current(review) || !filled(review.reviewer) || normalized(review.reviewer) === 'builder-self' ||
      !['independent-agent', 'human'].includes(review.reviewer_type) || review.open_blockers !== 0 ||
      !list(review.findings).some(f => filled(f) || filled(f?.evidence))) {
    add('critique', 'Require separate rendered review, explicit findings and zero unresolved visual blockers.');
  }
  if (normalized(run.owner_feedback) === 'rejected') {
    add('critique', 'Owner rejected visual direction; revise before proceeding.');
  }
  if (run.owner_approval_required !== false && !current(run.owner_approval)) {
    add('critique', 'Required owner acceptance is absent for this revision.');
  }
  if (!current(run.functional_review)) {
    add('integration', 'Verify interactions, responsive layout, accessibility and performance scope.');
  }
  if (run.mode === 'upgrade' && !current(run.preservation_review)) {
    add('integration', 'Verify original routes, booking/payment, SEO, analytics and data against baseline as applicable.');
  }
  if (!current(run.rollback)) add('release', 'Record rollback or reversible handoff.');
  if (!current(run.publish_authorization)) add('release', 'Explicit authorization for production release is absent.');

  return {
    route: selected,
    next: stages.find(stage => failures.some(f => f.stage === stage)) || 'ready-for-authorized-release',
    preview_ready: failures.every(failure => failure.stage === 'release'),
    release_ready: failures.length === 0,
    failures,
    notice: 'Manifest assertions only. Verify evidence contents and actual site separately; this program does not judge beauty, invoke skills, edit or publish.'
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const path = process.argv[2];
    if (!path) throw Error('Usage: node engine/check.mjs <manifest.json>');
    const run = JSON.parse(readFileSync(path, 'utf8'));
    if (!run || Array.isArray(run) || typeof run !== 'object') throw Error('Expected object');
    const result = evaluate(run, dirname(path));
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = (result.audit_ready || result.release_ready) ? 0 : 2;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
