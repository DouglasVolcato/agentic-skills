import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, existsSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../skills/workflow/scripts/run-log.mjs', import.meta.url));
const proposal = {
  id: 'e1', target: 'first-goal', revision: 'v1', step: 'design',
  status: 'needs_input', artifact: 'docs/design/first-goal.md'
};
function workspace(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'agentic skills '));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const file = join(cwd, '.workflow', 'runs', 'demo.jsonl');
  const run = (event, ok = true, id = 'demo') => {
    const result = spawnSync(process.execPath, [cli, event ? 'record' : 'resume', id], {
      cwd, encoding: 'utf8', input: event ? JSON.stringify(event) : ''
    });
    assert.equal(result.status, ok ? 0 : 1, result.stderr || result.stdout);
    return ok ? JSON.parse(result.stdout) : result.stderr;
  };
  return { run, file };
}

test('a fresh process resumes only the matching decision and deduplicates retries', t => {
  const {run, file} = workspace(t);
  run(undefined, false);
  assert.equal(existsSync(file), false);
  run(proposal);
  assert.equal(run().action, 'ask');
  const accept = { ...proposal, id:'e2', status:'approved', next:'architect' };
  run({ ...accept, revision:'v0' }, false);
  run({ ...accept, artifact:'other.md' }, false);
  run({ ...accept, status:'passed' }, false);
  run({ ...proposal, id:'e2', step:'develop' }, false);
  run(accept);
  assert.equal(run(proposal).duplicate, true);
  run({ ...accept, next:'develop' }, false);
  assert.equal(run().action, 'review_next');
  assert.equal(run().last.next, 'architect');
  assert.equal(readFileSync(file, 'utf8').trimEnd().split('\n').length, 2);
});

test('a changed proposal invalidates the earlier answer', t => {
  const {run} = workspace(t);
  run(proposal);
  run({ ...proposal, revision:'v2', id:'e2' });
  run({ ...proposal, status:'approved', id:'e3' }, false);
  assert.equal(run().last.revision, 'v2');
});

test('resume checks approval bindings and event identity across the entire saved history', t => {
  const { run, file } = workspace(t);
  const decision = { ...proposal, question_id:'q1' };
  run(decision);
  run({ ...decision, id:'e2', status:'approved', next:'architect' });
  const rows = readFileSync(file, 'utf8').trimEnd().split('\n').map(JSON.parse);
  for (const change of [{question_id:'q2'}, {target:'other'}, {id:'e1'}, {depends_on:['missing']}]) {
    const altered = [rows[0], { ...rows[1], ...change }];
    writeFileSync(file, altered.map(row => JSON.stringify(row)).join('\n') + '\n');
    run(undefined, false);
  }
});

test('interrupted, failed, blocked and untested work never advances on resume', t => {
  const {run} = workspace(t);
  const build = { ...proposal, step:'develop', status:'started' };
  run(build);
  assert.equal(run().action, 'reconcile');
  run({ ...build, id:'e2' }, false);
  for (const status of ['failed', 'blocked', 'not_run']) {
    run({ ...build, id: status, status, next:'sync' }, false);
    run({ ...build, id: status, status });
    assert.equal(run().action, 'stop');
  }
});

test('invalid events, stale locks and damaged logs fail closed', t => {
  const {run, file} = workspace(t);
  run(proposal, false, '../outside');
  run({ ...proposal, artifact:'../wrong.md' }, false);
  run({ ...proposal, secret:'private' }, false);
  run({ ...proposal, step:'unknown' }, false);
  assert.equal(existsSync(file), false);
  run(proposal);
  const body = readFileSync(file, 'utf8');
  writeFileSync(file + '.lock', '');
  run(proposal, false);
  assert.equal(readFileSync(file, 'utf8'), body);
  rmSync(file + '.lock');
  writeFileSync(file, body + '{');
  run(undefined, false);
  run(proposal, false);
  assert.equal(readFileSync(file, 'utf8'), body + '{');
});

test('a private brainstorming question survives a restart without writing scope', t => {
  const { run, file } = workspace(t);
  const choice = { id:'ask1', target:'repair', step:'scope', mode:'explore',
    revision:'concept1', status:'needs_input', question_id:'q25' };
  run(choice);
  const resumed = run();
  assert.equal(resumed.action, 'ask');
  assert.equal(resumed.last.question_id, 'q25');
  assert.equal(resumed.last.mode, 'explore');
  assert.equal(existsSync(join(file, '..', '..', '..', 'docs')), false);
  const approval = { ...choice, id:'answer1', status:'approved', next:'scope', next_mode:'plan' };
  for (const delta of [{question_id:'q24'}, {mode:'plan'}, {target:'another'}, {revision:'concept2'}])
    run({ ...approval, ...delta }, false);
  run(approval);
  assert.equal(run().last.next_mode, 'plan');
  assert.equal(run().action, 'review_next');
});

test('an old unresolved event with no question or artifact needs clarification', t => {
  const { run } = workspace(t);
  const old = { ...proposal, step:'scope', artifact:undefined };
  run(old);
  assert.equal(run().reason, 'missing_question_id');
  run({ ...old, id:'e2', status:'approved' }, false);
  run({ ...old, id:'e2', revision:'v2', question_id:'q1' });
  assert.equal(run().last.question_id, 'q1');
});

test('legacy recommendations without a mode pause rather than select a check', t => {
  const { run } = workspace(t);
  run({ ...proposal, status:'passed', next:'check' });
  const { action, reason, last } = run();
  assert.equal(action, 'ask');
  assert.equal(reason, 'missing_next_mode');
  assert.equal(last.next, 'check');
});

test('all four check modes round trip and a started review must retain its mode', t => {
  const { run } = workspace(t);
  for (const next_mode of ['verify','review','review area','both']) {
    const id = next_mode.replace(' ', '_');
    run({ ...proposal, id, status:'passed', next:'check', next_mode });
    const resumed = run();
    assert.equal(resumed.action, 'review_next');
    assert.equal(resumed.last.next_mode, next_mode);
  }
  const review = { ...proposal, id:'start', step:'check', mode:'review area', status:'started' };
  run(review);
  run({ ...review, id:'finish', mode:'review', status:'passed' }, false);
  assert.equal(run().action, 'reconcile');
  run({ ...review, id:'finish', status:'passed' });
  assert.equal(run().action, 'stop');
});

test('a pending decision is bound to completed upstream events', t => {
  const { run } = workspace(t);
  const source = { ...proposal, step:'scope', mode:'plan', status:'passed',
    artifact:'docs/scope/scope.md', evidence:['docs/reviews/escopo.md'] };
  run(source);
  run({ ...source, id:'skip', status:'skipped' });
  const ask = { ...proposal, id:'e2', question_id:'q1', depends_on:['e1'] };
  for (const depends_on of [['unknown'],['e1','e1'],['skip'],['e2']])
    run({ ...ask, depends_on }, false);
  run(ask);
  const approve = { ...ask, id:'e3', status:'approved', next:'document', next_mode:'pr' };
  run({ ...approve, depends_on:[] }, false);
  run(approve);
  assert.deepEqual(run().last.depends_on, ['e1']);
  assert.equal(run(source).last.next_mode, 'pr');
});

test('invalid modes, inline questions and unsafe references are rejected before writing', t => {
  const { run, file } = workspace(t);
  const passed = { ...proposal, status:'passed' };
  for (const delta of [
    {mode:'plan'}, {next_mode:'review'}, {next:'check', next_mode:'review area reports'},
    {next:'scope', next_mode:'pr'}, {question_id:'q'}, {evidence:['../file']},
    {evidence:['/root']}, {evidence:['C:/project']}, {evidence:'text'}, {depends_on:'e1'}
  ]) run({ ...passed, ...delta }, false);
  run({ ...proposal, question_id:'private question?' }, false);
  run({ ...proposal, question:'which option?' }, false);
  assert.equal(existsSync(file), false);
});
