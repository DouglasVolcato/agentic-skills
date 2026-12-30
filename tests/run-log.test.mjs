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
