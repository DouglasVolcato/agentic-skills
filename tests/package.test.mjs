import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const load = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const skills = 'architect audit check debug design develop document scope sync test workflow'.split(' ');

test('plugin and distribution point at the same eleven independent skills', () => {
  const manifest = JSON.parse(load('.codex-plugin/plugin.json'));
  const pkg = JSON.parse(load('package.json'));
  assert.equal(manifest.name, pkg.name);
  assert.equal(manifest.version, pkg.version);
  assert.ok(load('CHANGELOG.md').includes('## ' + pkg.version));
  assert.ok(load('README.md').includes('Version ' + pkg.version));
  assert.equal(manifest.repository, pkg.homepage);
  const dir = new URL('../' + manifest.skills, import.meta.url);
  assert.deepEqual(readdirSync(dir).sort(), skills);
  for (const skill of skills) {
    const folder = 'skills/' + skill + '/';
    const body = load(folder + 'SKILL.md');
    assert.equal(body.split(/\r?\n/)[1], 'name: ' + skill);
    assert.ok(load(folder + 'agents/openai.yaml').includes('$' + skill));
  }
});

test('each standalone skill and delegated writing prompt requires English output', () => {
  const instruction = 'Use plain English for all prompts, replies and generated documents.';
  for (const skill of skills)
    assert.ok(load('skills/' + skill + '/SKILL.md').includes(instruction), skill);
  for (const file of ['.claude/agents/researcher.md', '.claude/agents/scout.md',
    ...['architect','audit','check','document','sync','test'].map(skill =>
      'skills/' + skill + (skill === 'check' ? '/review-agent-prompt.md' : '/agent-prompt.md'))])
    assert.match(load(file), /\bEnglish\b/, file);
});

test('the README lists every skill and the user guides have working local links', () => {
  const readme = load('README.md');
  for (const skill of skills)
    assert.ok(readme.includes('](skills/' + skill + '/SKILL.md)'), skill);
  const root = new URL('../', import.meta.url);
  const link = /\]\(([^)]+)\)|href="([^"]+)"/g;
  for (const path of ['README.md','docs/conventions.md','docs/test-scenarios.md','docs/workflow-guide.md']) {
    for (const match of load(path).matchAll(link)) {
      const url = new URL(match[1] || match[2], new URL(path,root));
      if (url.protocol !== 'file:') continue;
      assert.ok(url.href.startsWith(root.href), path + ' links outside the package');
      if (url.pathname.endsWith('/')) {
        assert.ok(readdirSync(url).length);
        continue;
      }
      const text = readFileSync(url, 'utf8');
      if (!url.hash) continue;
      const anchors = [...text.matchAll(/^#+ (.+)$/gm)].map(m =>
        '#' + m[1].trim().toLowerCase().replace(/[^\w -]/g, '').replaceAll(' ', '-'));
      assert.ok(anchors.includes(url.hash), path + ' links to missing ' + url.hash);
    }
  }
});

test('the package and nested templates contain no GitHub Actions workflows', () => {
  function scan(dir, path = '') {
    for (const entry of readdirSync(dir, {withFileTypes:true})) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const name = path + entry.name;
      assert.doesNotMatch(name, /(?:^|\/)\.github\/workflows\//i, name);
      if (entry.isDirectory()) scan(new URL(encodeURIComponent(entry.name) + '/', dir), name + '/');
    }
  }
  scan(new URL('../', import.meta.url));
});

test('local checks and the GitHub Actions restriction travel with every standalone skill', () => {
  const rule = 'Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.';
  for (const path of ['AGENTS.md', 'CLAUDE.md', 'skills/workflow/factory.md',
      ...skills.map(s => 'skills/' + s + '/SKILL.md')])
    assert.ok(load(path).includes(rule), path);
});

test('optional instructions resolve inside the distributed skill', () => {
  function* markdown(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) yield* markdown(new URL(entry.name + '/', dir));
      else if (entry.name.endsWith('.md')) yield readFileSync(new URL(entry.name, dir), 'utf8');
    }
  }
  const reference = /`((?:modes|approaches|internal|ui|flow|templates|agent-modes|patterns|scripts)\/[a-z0-9-]+\.(?:md|mjs))`/g;
  for (const skill of skills) {
    const folder = 'skills/' + skill + '/';
    for (const body of markdown(new URL('../' + folder, import.meta.url))) {
      for (const [, path] of body.matchAll(reference))
        assert.ok(load(folder + path).trim().length, folder + path);
    }
  }
});

test('all skills preserve the factory handoff and leave tool selection to the host', () => {
  for (const skill of skills) {
    const entry = load('skills/' + skill + '/SKILL.md');
    for (const field of ['id', 'target', 'revision', 'step', 'question_id', 'input_kind', 'next_mode', 'next_unit', 'depends_on'])
      assert.ok(entry.includes('`' + field + '`'), skill + ' missing ' + field);
    assert.doesNotMatch(entry, /\bnpx skills\b|\bgh pr (?:edit|create)\b|\bonly required CLI\b|\bClaude Code:/i);
  }
});

test('every example factory event round trips through the installed host utility', async t => {
  const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const { execFileSync } = await import('node:child_process');
  const cwd = mkdtempSync(join(tmpdir(), 'skills-docs-'));
  t.after(() => rmSync(cwd, {recursive:true, force:true}));
  const cli = fileURLToPath(new URL('../skills/workflow/scripts/run-log.mjs', import.meta.url));
  const lines = load('skills/workflow/factory.md').split(/\r?\n/).filter(l => l.startsWith('{'));
  const routes = [];
  for (const input of lines) {
    execFileSync(process.execPath, [cli, 'record', 'example'], {input, cwd});
    const {action, last} = JSON.parse(execFileSync(process.execPath,
      [cli, 'resume', 'example'], {cwd, encoding:'utf8'}));
    routes.push([action,last.next,last.next_mode,last.next_unit].filter(Boolean).join(' '));
  }
  assert.deepEqual(routes, ['ask','review_next architect','review_next develop pilot P1',
    'review_next check verify P1','review_next design pilot P1','ask','review_next develop wave W1']);
});

test('global redesign keeps the same commands and decision fields across independent skills', () => {
  const workflow = load('skills/workflow/SKILL.md');
  const commands = ['/audit global redesign','/scope global redesign','/design <slug>',
    '/architect <slug>','/develop pilot <slug>','/check verify <slug> P1','/design <slug> pilot',
    '/develop wave <slug> W1','/check verify <slug> W1','/check verify <slug>'];
  let position = workflow.indexOf('## Global redesign');
  assert.ok(position > 0);
  for (const command of commands) {
    const next = workflow.indexOf('`' + command,position);
    assert.ok(next > 0,command);
    position = next + command.length;
  }
  for (const path of ['scope/modes/redesign','design/SKILL','develop/SKILL','check/modes/redesign','sync/agent-prompt']) {
    assert.ok(load('skills/'+path+'.md').includes('**Pilot basis:**'),path);
  }
  for (const path of ['architect/spec-template','architect/agent-prompt','architect/internal/after-subagent','develop/SKILL']) {
    assert.ok(load('skills/'+path+'.md').includes('**Ratification:**'),path);
  }
});

test('foundation capture returns to scope before optional setup', () => {
  for (const path of ['workflow/SKILL','audit/agent-prompt','scope/modes/replan','sync/agent-prompt']) {
    const body = load('skills/'+path+'.md');
    for (const field of ['Capture:', 'Setup:']) assert.ok(body.includes(field),path+' '+field);
  }
  assert.match(load('skills/workflow/SKILL.md'),/\/develop scaffold.*\/audit.*\/scope.*\/develop tooling/);
});
