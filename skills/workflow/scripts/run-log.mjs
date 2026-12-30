#!/usr/bin/env node
// Host utility. It never executes a step or changes a product document.
import { appendFileSync, closeSync, lstatSync, mkdirSync, openSync, readFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const steps = new Set('workflow scope design audit architect develop check test debug document sync'.split(' '));
const states = new Set('started needs_input approved passed failed blocked not_run skipped'.split(' '));
const fields = new Set('id target step revision status artifact next mode next_mode question_id evidence depends_on'.split(' '));
const modes = {
  check: ['verify', 'review', 'review area', 'both'],
  scope: ['explore', 'plan', 'add', 'replan'],
  document: ['pr', 'changelog', 'release-note', 'postmortem']
};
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
  if ('question_id' in event) requireTrue(validId(event.question_id) && ['needs_input','approved'].includes(status),
    'Use an opaque question ID on a decision');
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
function transition(last, event, events, replay = false) {
  const same = last && last.step === event.step && last.revision === event.revision && last.mode === event.mode;
  requireTrue(!last || last.target === event.target, 'Keep a single target per run');
  for (const id of event.depends_on ?? []) {
    const priorStep = events.get(id);
    requireTrue(priorStep && ['approved', 'passed'].includes(priorStep.status), 'Missing or incomplete dependency');
  }
  if (event.status === 'approved') {
    requireTrue(same && last.status === 'needs_input' && last.artifact === event.artifact &&
      last.question_id === event.question_id && (replay || event.question_id || event.artifact) &&
      isDeepStrictEqual(last.depends_on ?? [], event.depends_on ?? []),
      'Approval needs a matching pending decision');
  }
  if (last?.status === 'needs_input' && event.status !== 'approved') {
    requireTrue(event.step === last.step && event.status === 'needs_input' && last.revision !== event.revision,
      'Resolve the pending decision or submit a revised proposal');
  }
  if (last?.status === 'started') {
    requireTrue(same && event.status !== 'started', 'Reconcile the interrupted step first');
  }
}
function readLog(file, run) {
  const info = stat(file);
  const events = new Map();
  let last;
  if (!info) return { events, last };
  requireTrue(info.isFile() && info.nlink === 1, 'Expected a regular log');
  const body = readFileSync(file, 'utf8');
  requireTrue(body.endsWith('\n'), 'Incomplete log, inspect before continuing');
  body.trimEnd().split('\n').forEach((line, index) => {
    const entry = JSON.parse(line);
    const { seq, run: name, at, ...data } = entry;
    requireTrue(name === run && seq === index + 1 && Number.isFinite(Date.parse(at)), 'Invalid log sequence');
    validate(data);
    requireTrue(!events.has(data.id), 'Duplicate event in log');
    transition(last, data, events, true);
    events.set(data.id, entry);
    last = entry;
  });
  return { events, last };
}
function record(file, run, event) {
  const lock = file + '.lock';
  const fd = openSync(lock, 'wx', 0o600);
  try {
    const { events, last } = readLog(file, run);
    const prior = events.get(event.id);
    if (prior) {
      const { at, seq, run: name, ...data } = prior;
      requireTrue(isDeepStrictEqual(data, event), 'Event ID already used with different data');
      return { duplicate: true, last };
    }
    transition(last, event, events);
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
  const { last } = readLog(file, run);
  requireTrue(last, 'Unknown run');
  if (!last.question_id && (last.status === 'needs_input' || (last.status === 'approved' && !last.artifact)))
    return { action: 'ask', reason: 'missing_question_id', last };
  if (modes[last.next] && !last.next_mode)
    return { action: 'ask', reason: 'missing_next_mode', last };
  const action = { started:'reconcile', needs_input:'ask', failed:'stop', blocked:'stop', not_run:'stop' }[last.status];
  return { action: action ?? (last.next ? 'review_next' : 'stop'), last };
}
try {
  console.log(JSON.stringify(main(process.argv.slice(2))));
} catch (err) {
  console.error(err instanceof SyntaxError ? 'Invalid event or log JSON' :
    err.code === 'EEXIST' ? 'Busy, inspect lock before retrying' : err.message);
  process.exitCode = 1;
}
