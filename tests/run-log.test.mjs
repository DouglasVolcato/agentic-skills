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

test('answering a question neither approves work nor blocks a second question', t => {
  const {run} = workspace(t);
  const q = {id:'q', target:'shop', revision:'r1', step:'scope', mode:'explore',
    status:'needs_input', question_id:'q1', input_kind:'question'};
  run(q);
  for (const status of ['approved','rejected']) run({...q,id:'a',status}, false);
  run({...q,id:'a',status:'answered',next:'develop'}, false);
  run({...q,id:'a',status:'answered'});
  assert.equal(run().action,'review_answer');
  run({...q,id:'q2',question_id:'q2',depends_on:['a']},false);
  run({...q,id:'q2',question_id:'q2'});
  assert.equal(run().last.question_id,'q2');
});

test('the next build operation survives a restart, old ambiguous recommendations ask', t => {
  const {run} = workspace(t);
  const e = {...proposal, step:'architect',status:'passed',next:'develop'};
  run(e);
  assert.equal(run().reason,'missing_next_mode');
  for (const next_mode of ['scaffold','tooling','feature']) {
    run({...e,id:next_mode,next_mode});
    assert.equal(run().last.next_mode,next_mode);
  }
  run({...e,id:'x',next_unit:'../unsafe'},false);
  run({...e,id:'x',next:undefined,next_unit:'W1'},false);
});

const direction = {...proposal,id:'d',question_id:'direction1',mode:'global',input_kind:'approval'};
const approved = {...direction,id:'yes',status:'approved',next:'architect'};
function pilot(revision) {
  const unit = 'P1';
  const evidence = ['docs/reviews/pilot-'+revision+'.md'];
  const build = {target:proposal.target,unit,revision,id:'b'+revision,step:'develop',mode:'pilot',
    status:'passed',depends_on:['yes'],next:'check',next_mode:'verify',next_unit:unit};
  const check = {target:proposal.target,unit,revision,id:'v'+revision,step:'check',mode:'verify',
    status:'passed',evidence,depends_on:[build.id],next:'design',next_mode:'pilot',next_unit:unit};
  const ask = {...direction,unit,revision,mode:'pilot',id:'p'+revision,question_id:'expand'+revision,
    depends_on:[check.id],evidence};
  const allow = {...ask,id:'a'+revision,status:'approved',next:'develop',next_mode:'wave',next_unit:'W1'};
  return {build,check,ask,allow};
}
const wave = {id:'w',target:proposal.target,unit:'W1',step:'develop',mode:'wave',revision:'batch1',status:'started'};

test('a missing gate can be reported without granting a build or migration', t => {
  const {run} = workspace(t);
  for (const request of [pilot('r1').build, wave]) {
    const blocked = {...request, id:'hold'+request.unit, status:'blocked', depends_on:[],
      next:undefined,next_mode:undefined,next_unit:undefined};
    run(blocked);
    assert.equal(run().action,'stop');
    run(request,false);
    run({...request,depends_on:[blocked.id]},false);
  }
});

test('redesign requires measured pilot and separate consent, then reconciles the precise wave', t => {
  const {run} = workspace(t);
  const {build,check,ask,allow} = pilot('r1');
  run(build,false);
  run(direction);
  run({...approved,next:'develop',next_mode:'wave',next_unit:'W1'},false);
  run(approved);
  run({...wave,depends_on:['yes']},false);
  run(build);
  run({...check,status:'blocked',next:undefined,next_mode:undefined,next_unit:undefined,id:'blocked'});
  run({...ask,depends_on:['blocked']},false);
  run(check);
  run({...wave,depends_on:[check.id]},false);
  for(const delta of [{revision:'older'}, {unit:'P2'}, {evidence:['other.md']}, {artifact:'other.md'}])
    run({...ask,...delta},false);
  run(ask);
  run({...allow,status:'answered',next:undefined,next_mode:undefined,next_unit:undefined},false);
  run({...allow,evidence:['other.md']},false);
  run(allow);
  assert.equal(run().last.next_unit,'W1');
  const first={...wave,depends_on:[allow.id]};
  run(first);
  assert.equal(run().action,'reconcile');
  run({...first,id:'end',unit:'W2',status:'passed'},false);
  const end={...first,id:'end',status:'passed',next:'check',next_mode:'verify',next_unit:'W1'};
  run(end);
  run({...end,step:'check',mode:'verify',id:'verify1',depends_on:[end.id],next:undefined,next_mode:undefined,next_unit:undefined});
  run({...first,unit:'W2',id:'w2',revision:'batch2',depends_on:[allow.id,'verify1']});
  assert.equal(run(first).duplicate,true);
  assert.equal(run().last.unit,'W2');
});

test('rejected pilot stops expansion until a revised build is verified and approved', t => {
  const {run} = workspace(t);
  const a=pilot('r1'), b=pilot('r2');
  for (const e of [direction,approved,a.build,a.check,a.ask]) run(e);
  run({...a.ask,id:'no',status:'rejected'});
  assert.equal(run().action,'stop');
  run(a.allow,false);
  run({...a.ask,id:'again',question_id:'tryAgain'},false);
  run({...wave,depends_on:['no']},false);
  run(b.build);
  run({...b.ask,depends_on:[a.check.id]},false);
  for (const e of [b.check,b.ask,b.allow]) run(e);
  run({...wave,depends_on:[b.allow.id]});
  assert.equal(run().last.unit,'W1');
});

test('a superseded decision invalidates downstream evidence without touching unrelated work', t => {
  const {run} = workspace(t);
  const {build,check,ask,allow}=pilot('r1');
  run({...proposal,id:'other',step:'audit',status:'passed',artifact:'AGENTS.md'});
  for (const e of [direction,approved,build,check,ask,allow]) run(e);
  const revised={...direction,id:'d2',revision:'v2',question_id:'direction2'};
  run(revised);
  run({...revised,id:'yes2',status:'approved'});
  run({...wave,depends_on:[allow.id]},false);
  run({...build,id:'old'},false);
  run({...build,id:'current',revision:'r2',depends_on:['yes2','other']});
  assert.equal(run().action,'review_next');
});

test('changing the confirmed spec or rebuilding a pilot invalidates the prior expansion', t => {
  const {run} = workspace(t);
  const spec = {...proposal,step:'architect',id:'spec',artifact:'docs/specs/0001.md',
    status:'passed',depends_on:['yes']};
  const {build,check,ask,allow} = pilot('r1');
  for (const e of [direction,approved,spec,{...build,depends_on:['yes','spec']},check,ask,allow]) run(e);
  run({...spec,id:'spec2',revision:'v2'});
  run({...wave,depends_on:[allow.id]},false);
  const b = pilot('r2');
  run({...b.build,depends_on:['yes','spec2']});
  for (const e of [b.check,b.ask,b.allow]) run(e);
  run({...pilot('r3').build,depends_on:['yes','spec2']});
  run({...wave,depends_on:[b.allow.id]},false);
});

test('a change of visual scope cannot revive an older approval of the same brief', t => {
  const {run} = workspace(t);
  const first = {...direction,mode:'local'};
  const second = {...direction,mode:'flow',revision:'v2',id:'new',question_id:'q2'};
  run(first);
  run({...first,id:'consent',status:'approved'});
  run(second);
  run({...second,id:'declined',status:'rejected'});
  run({...proposal,id:'invalid',step:'develop',mode:'feature',status:'started',depends_on:['consent']},false);
  assert.equal(run().action,'stop');
});

test('a legacy stale dependency pauses on resume even if it was accepted by an earlier logger', t => {
  const {run,file} = workspace(t);
  const first={...proposal,question_id:'q1'};
  run(first);
  run({...first,id:'a1',status:'approved'});
  const second={...first,id:'p2',revision:'v2',question_id:'q2'};
  run(second);
  run({...second,id:'a2',status:'approved'});
  const stale={target:proposal.target,step:'architect',revision:'spec1',id:'bad',status:'passed',
    depends_on:['a1'],next:'develop',next_mode:'feature'};
  run(stale,false);
  writeFileSync(file,JSON.stringify({...stale,run:'demo',seq:5,at:new Date().toISOString()})+'\n',{flag:'a'});
  assert.equal(run().reason,'superseded_dependency');
});
