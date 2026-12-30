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
  assert.ok(load('README.md').includes('Versão ' + pkg.version));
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
    for (const field of ['id', 'target', 'revision', 'step', 'question_id', 'next_mode'])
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
  assert.ok(lines.length >= 2);
  for (const input of lines) execFileSync(process.execPath, [cli, 'record', 'example'], {input, cwd});
  const result = execFileSync(process.execPath, [cli, 'resume', 'example'], {cwd, encoding:'utf8'});
  assert.equal(JSON.parse(result).last.next, 'architect');
});
