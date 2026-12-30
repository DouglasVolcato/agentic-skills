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
