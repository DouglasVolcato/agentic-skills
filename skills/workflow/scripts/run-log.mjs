#!/usr/bin/env node
// Host utility. It never executes a step or changes a product document.
import { appendFileSync, closeSync, lstatSync, mkdirSync, openSync, readFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const steps = new Set('workflow scope design audit architect develop check test debug document sync'.split(' '));
const states = new Set('started needs_input approved passed failed blocked not_run skipped'.split(' '));
const fields = new Set('id target step revision status artifact next'.split(' '));
function requireTrue(value, message) {
  if (!value) throw new Error(message);
}
function validId(s) {
  return typeof s === 'string' && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(s)
    && !/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(s);
}
function validate(event) {
  requireTrue(event && Object.keys(event).every(k => fields.has(k)), 'Unexpected field');
  const { id, target, step, revision, status, artifact, next } = event;
  requireTrue([id, target, revision].every(validId), 'Invalid id, target or revision');
  requireTrue(steps.has(step) && states.has(status), 'Unknown step or status');
  if (artifact != null) {
    requireTrue(typeof artifact === 'string' && artifact.length <= 400 &&
      artifact.split('/').every(p => /^(?!\.{1,2}$)[\p{L}\d._ -]+$/u.test(p)), 'Use a relative artifact path');
  }
  if (next != null) requireTrue(steps.has(next) && ['approved','passed','skipped'].includes(status),
    'Only a finished step can recommend a next step');
}
function stat(path) {
  const info = lstatSync(path, { throwIfNoEntry: false });
  requireTrue(!info?.isSymbolicLink(), 'Run log links are not supported');
  return info;
}
function readLog(file, run) {
  const info = stat(file);
  if (!info) return [];
  requireTrue(info.isFile() && info.nlink === 1, 'Expected a regular log');
  const body = readFileSync(file, 'utf8');
  requireTrue(body.endsWith('\n'), 'Incomplete log, inspect before continuing');
  return body.trimEnd().split('\n').map((line, index) => {
    const entry = JSON.parse(line);
    const { seq, run: name, at, ...data } = entry;
    requireTrue(name === run && seq === index + 1 && Number.isFinite(Date.parse(at)), 'Invalid log sequence');
    validate(data);
    return entry;
  });
}
function record(file, run, event) {
  validate(event);
  const lock = file + '.lock';
  const fd = openSync(lock, 'wx', 0o600);
  try {
    const history = readLog(file, run);
    const prior = history.find(e => e.id === event.id);
    const last = history.at(-1);
    if (prior) {
      const { at, seq, run: name, ...data } = prior;
      requireTrue(isDeepStrictEqual(data, event), 'Event ID already used with different data');
      return { duplicate: true, last };
    }
    const same = last && last.step === event.step && last.revision === event.revision;
    requireTrue(!last || last.target === event.target, 'Keep a single target per run');
    if (event.status === 'approved') {
      requireTrue(same && last.status === 'needs_input' && last.artifact === event.artifact,
        'Approval needs a matching pending decision');
    }
    if (last?.status === 'needs_input' && event.status !== 'approved') {
      requireTrue(event.step === last.step && event.status === 'needs_input' && !same,
        'Resolve the pending decision or submit a revised proposal');
    }
    if (last?.status === 'started') {
      requireTrue(same && event.status !== 'started', 'Reconcile the interrupted step first');
    }
    const row = { run, seq: history.length + 1, at: new Date().toISOString(), ...event };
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
  const last = readLog(file, run).at(-1);
  requireTrue(last, 'Unknown run');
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
