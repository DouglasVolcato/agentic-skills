#!/usr/bin/env node
// Host utility. It never executes a step or changes a product document.
import { appendFileSync, closeSync, lstatSync, mkdirSync, openSync, readFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const steps = new Set('workflow scope design audit architect develop check test debug document sync'.split(' '));
const states = new Set('started needs_input approved answered rejected passed failed blocked not_run skipped'.split(' '));
const fields = new Set('id target step revision status artifact next mode next_mode unit next_unit question_id input_kind evidence depends_on'.split(' '));
const modes = {
  check: ['verify', 'review', 'review area', 'both'],
  scope: ['explore', 'plan', 'add', 'replan', 'redesign'],
  design: ['local', 'flow', 'global', 'pilot'],
  develop: ['feature', 'scaffold', 'tooling', 'pilot', 'wave'],
  document: ['pr', 'changelog', 'release-note', 'postmortem']
};
const responses = new Set(['approved','answered','rejected']);
const completed = new Set(['approved','passed']);
function requireTrue(value, message) {
  if (!value) throw new Error(message);
}
function validId(s) {
  return typeof s === 'string' && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(s)
    && !/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(s);
}
function relativePath(path) {
  return typeof path === 'string' && path.length <= 400 &&
    path.split('/').every(p => /^(?!\.{1,2}$)[\p{L}\d._ -]+$/u.test(p) && !/[. ]$/.test(p));
}
function list(values, valid) {
  return Array.isArray(values) && values.length <= 32 && values.every(valid) && new Set(values).size === values.length;
}
function validate(event) {
  requireTrue(event && Object.keys(event).every(k => fields.has(k)), 'Unexpected field');
  const { id, target, step, revision, status, artifact, next } = event;
  requireTrue([id, target, revision].every(validId), 'Invalid id, target or revision');
  requireTrue(steps.has(step) && states.has(status), 'Unknown step or status');
  if (artifact != null) requireTrue(relativePath(artifact), 'Use a relative artifact path');
  if ('mode' in event) requireTrue(modes[step]?.includes(event.mode), 'Unknown step mode');
  if ('next_mode' in event) requireTrue(steps.has(next) && modes[next]?.includes(event.next_mode), 'Unknown next mode');
  if ('unit' in event) requireTrue(validId(event.unit), 'Invalid unit');
  if ('next_unit' in event) requireTrue(next && validId(event.next_unit), 'Invalid next unit');
  if (['pilot','wave'].includes(event.mode)) requireTrue(event.unit, 'Missing unit');
  if (['pilot','wave'].includes(event.next_mode)) requireTrue(event.next_unit, 'Missing next unit');
  if ('question_id' in event) requireTrue(validId(event.question_id) && (status === 'needs_input' || responses.has(status)),
    'Use an opaque question ID on a decision');
  if ('input_kind' in event) requireTrue(event.question_id && ['question','approval'].includes(event.input_kind),
    'A typed question needs a reference');
  if ('evidence' in event) requireTrue(list(event.evidence, relativePath), 'Expected relative evidence paths');
  if ('depends_on' in event) requireTrue(list(event.depends_on, validId), 'Expected distinct event IDs');
  if (next != null) requireTrue(steps.has(next) && ['approved','passed','skipped'].includes(status),
    'Only a finished step can recommend a next step');
}
function stat(path) {
  const info = lstatSync(path, { throwIfNoEntry: false });
  requireTrue(!info?.isSymbolicLink(), 'Run log links are not supported');
  return info;
}
// A newer decision on the same document, or another attempt for a named unit,
// retires the earlier evidence. Unrelated units remain valid.
function slot(e) {
  if (e.status === 'skipped') return;
  if (e.step === 'design' && e.mode !== 'pilot' && e.artifact)
    return JSON.stringify(['brief', e.artifact]);
  if (e.unit || e.artifact || e.status === 'needs_input' || responses.has(e.status))
    return JSON.stringify([e.step, e.mode, e.unit, e.unit ? null : e.artifact]);
}
function current(event, events, latest) {
  const pending = [event], seen = new Set();
  while (pending.length) {
    const e = pending.pop();
    if (seen.has(e.id)) continue;
    seen.add(e.id);
    const key = slot(e);
    if (key && latest.get(key) !== e.id) return false;
    for (const id of e.depends_on ?? []) pending.push(events.get(id));
  }
  return true;
}
function redesign(event, deps, events) {
  const { step, mode, unit, revision, status } = event;
  // Hosts must be able to report a missing prerequisite without claiming a build.
  if (status === 'blocked' || status === 'not_run') return;
  const approved = mode => deps.some(d => d.step === 'design' && d.mode === mode && d.status === 'approved');
  if (step === 'design' && mode === 'global' && status === 'approved')
    requireTrue(event.input_kind === 'approval' && event.artifact, 'Missing approved direction or brief');
  if (step === 'develop' && mode === 'pilot')
    requireTrue(approved('global'), 'A pilot needs approved direction');
  if (step === 'develop' && mode === 'wave')
    requireTrue(approved('pilot'), 'A wave needs explicit pilot approval');
  if (step === 'design' && mode === 'pilot') {
    requireTrue(event.input_kind === 'approval' && event.artifact && event.evidence?.length,
      'Pilot decision needs its brief and evidence');
    const check = deps.find(d => d.step === 'check' && d.mode === 'verify' &&
      d.unit === unit && d.revision === revision && d.status === 'passed' &&
      d.evidence?.some(path => event.evidence.includes(path)));
    requireTrue(check?.depends_on?.some(id => {
      const b = events.get(id);
      return b.step === 'develop' && b.mode === 'pilot' && b.status === 'passed' &&
        b.unit === unit && b.revision === revision && b.depends_on.some(ref => {
          const direction = events.get(ref);
          return direction.step === 'design' && direction.mode === 'global' &&
            direction.status === 'approved' && direction.artifact === event.artifact;
        });
    }), 'Missing verified pilot build');
  }
  if (event.next_mode === 'wave')
    requireTrue(approved('pilot') || (step === 'design' && mode === 'pilot' && status === 'approved'),
      'Cannot recommend a wave before pilot approval');
}
function transition(last, event, events, latest, replay = false) {
  const same = last && ['step','mode','revision','unit'].every(k => last[k] === event[k]);
  requireTrue(!last || last.target === event.target, 'Keep a single target per run');
  const deps = (event.depends_on ?? []).map(id => events.get(id));
  for (const d of deps) {
    requireTrue(d && completed.has(d.status), 'Missing or incomplete dependency');
    if (!replay) requireTrue(current(d, events, latest), 'Superseded dependency');
  }
  const response = responses.has(event.status);
  if (response) {
    requireTrue(same && last.status === 'needs_input' && last.artifact === event.artifact &&
      last.question_id === event.question_id && last.input_kind === event.input_kind &&
      (event.question_id || (event.status === 'approved' && (replay || event.artifact))) &&
      isDeepStrictEqual(last.depends_on ?? [], event.depends_on ?? []),
      'Approval needs a matching pending decision');
    if (event.input_kind) requireTrue((event.input_kind === 'question') === (event.status === 'answered'),
      'Wrong kind of response');
    if (event.mode === 'pilot' || event.input_kind === 'approval')
      requireTrue(isDeepStrictEqual(last.evidence, event.evidence), 'Decision evidence changed');
  }
  if (last?.status === 'needs_input' && !response) {
    requireTrue(event.step === last.step && event.status === 'needs_input' && last.revision !== event.revision,
      'Resolve the pending decision or submit a revised proposal');
  }
  if (last?.status === 'started') {
    requireTrue(same && event.status !== 'started', 'Reconcile the interrupted step first');
    if (event.unit) requireTrue(isDeepStrictEqual(last.depends_on ?? [], event.depends_on ?? []),
      'Reconcile the original unit dependencies first');
  }
  redesign(event, deps, events);
  const key = slot(event);
  if (event.step === 'design' && event.mode === 'pilot' && event.status === 'needs_input') {
    const prior = events.get(latest.get(key));
    requireTrue(prior?.status !== 'rejected' || prior.revision !== event.revision,
      'Verify a revised pilot before asking again');
  }
  if (key) latest.set(key, event.id);
}
function readLog(file, run) {
  const info = stat(file);
  const events = new Map(), latest = new Map();
  let last;
  if (!info) return { events, latest, last };
  requireTrue(info.isFile() && info.nlink === 1, 'Expected a regular log');
  const body = readFileSync(file, 'utf8');
  requireTrue(body.endsWith('\n'), 'Incomplete log, inspect before continuing');
  body.trimEnd().split('\n').forEach((line, index) => {
    const entry = JSON.parse(line);
    const { seq, run: name, at, ...data } = entry;
    requireTrue(name === run && seq === index + 1 && Number.isFinite(Date.parse(at)), 'Invalid log sequence');
    validate(data);
    requireTrue(!events.has(data.id), 'Duplicate event in log');
    transition(last, data, events, latest, true);
    events.set(data.id, entry);
    last = entry;
  });
  return { events, latest, last };
}
function record(file, run, event) {
  const lock = file + '.lock';
  const fd = openSync(lock, 'wx', 0o600);
  try {
    const { events, latest, last } = readLog(file, run);
    const prior = events.get(event.id);
    if (prior) {
      const { at, seq, run: name, ...data } = prior;
      requireTrue(isDeepStrictEqual(data, event), 'Event ID already used with different data');
      return { duplicate: true, last };
    }
    transition(last, event, events, latest);
    const row = { run, seq: events.size + 1, at: new Date().toISOString(), ...event };
    appendFileSync(file, JSON.stringify(row) + '\n', { mode: 0o600 });
    return { duplicate: false, last: row };
  } finally {
    closeSync(fd);
    unlinkSync(lock);
  }
}
function main([command, run, ...extra]) {
  requireTrue(validId(run) && !extra.length && ['record','resume'].includes(command),
    'Usage: node run-log.mjs record|resume RUN_ID. Supply one JSON event on stdin for record.');
  const writing = command === 'record';
  const event = writing ? JSON.parse(readFileSync(0, 'utf8')) : null;
  if (writing) validate(event);
  const dir = join('.workflow','runs');
  for (const path of ['.workflow', dir]) {
    if (writing && !stat(path)) mkdirSync(path, { mode: 0o700, recursive: true });
    requireTrue(stat(path)?.isDirectory(), 'Missing run directory');
  }
  const file = join(dir, run + '.jsonl');
  if (writing) return record(file, run, event);
  const { events, latest, last } = readLog(file, run);
  requireTrue(last, 'Unknown run');
  if (!current(last, events, latest)) return { action:'stop', reason:'superseded_dependency', last };
  if (!last.question_id && (last.status === 'needs_input' || (last.status === 'approved' && !last.artifact)))
    return { action: 'ask', reason: 'missing_question_id', last };
  if (modes[last.next] && !last.next_mode)
    return { action: 'ask', reason: 'missing_next_mode', last };
  const action = { started:'reconcile', needs_input:'ask', answered:'review_answer', rejected:'stop', failed:'stop', blocked:'stop', not_run:'stop' }[last.status];
  return { action: action ?? (last.next ? 'review_next' : 'stop'), last };
}
try {
  console.log(JSON.stringify(main(process.argv.slice(2))));
} catch (err) {
  console.error(err instanceof SyntaxError ? 'Invalid event or log JSON' :
    err.code === 'EEXIST' ? 'Busy, inspect lock before retrying' : err.message);
  process.exitCode = 1;
}
