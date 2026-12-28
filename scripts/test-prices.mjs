import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, unlinkSync, existsSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HOBBIES } from '../src/data/hobbies.js';

// The CLI imports the tracked catalog but resolves all output relative to this temporary folder.
const cwd = mkdtempSync(join(tmpdir(), 'hobi-prices-'));
const cli = fileURLToPath(new URL('./prices.mjs', import.meta.url));
const db = join(cwd, 'src/data/hobbies.js');
const csv = join(cwd, 'data/hobby-prices.csv');
const patch = join(cwd, 'test.json');
const run = (args, expected = 0) => {
  const r = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
  assert.equal(r.status, expected, r.stderr || r.stdout);
  return r;
};
const output = () => {
  const src = readFileSync(db, 'utf8');
  return JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
};
const date = '2028-02';
const target = HOBBIES.find(h => h.id === 'leather-crafting');
const checkScope = ids => {
  const actual = output();
  assert.equal(actual.length, HOBBIES.length);
  for (const [i, h] of actual.entries()) {
    if (ids.has(h.id)) assert.equal(h.budget.price_verified_at, date);
    else assert.deepEqual(h, HOBBIES[i], h.id);
  }
};
try {
  mkdirSync(join(cwd, 'src/data'), { recursive: true });
  run(['export']);
  const [head, ...rows] = readFileSync(csv, 'utf8').split(/\r?\n/);
  const items = rows.filter(line => line.startsWith(target.id + ','));
  assert.ok(items.length >= 2);
  for (const bad of [items.slice(0, 1), [items[0], ...items.slice(0, -1)]]) {
    writeFileSync(csv, [head, ...bad].join('\n'));
    assert.match(run(['import'], 1).stderr, /eksik, yinelenen/);
    assert.ok(!existsSync(db));
  }
  for (const bad of ['2027-00', '2027-13', '2027-99', '']) {
    assert.match(run(['sync', '--date=' + bad], 1).stderr, /Geçersiz tarih/);
  }
  run(['scale', '--factor=1.2', '--category=absent'], 1);
  assert.ok(!existsSync(db));
  writeFileSync(csv, [head, ...items].join('\n'));
  run(['import', '--date=' + date]);
  checkScope(new Set([target.id]));
  const imported = output().find(h => h.id === target.id);
  assert.equal(imported.budget.initial_setup_min, target.budget.initial_setup_min);
  assert.equal(imported.starter_kit.length, target.starter_kit.length);
  writeFileSync(patch, JSON.stringify({ [target.id]: { monthly_recurring_min: 777 } }));
  run(['apply', '--patch=test.json', '--date=' + date]);
  checkScope(new Set([target.id]));
  assert.equal(output().find(h => h.id === target.id).budget.monthly_recurring_min, 777);
  run(['scale', '--factor=2', '--category=craft_making', '--date=' + date]);
  checkScope(new Set(HOBBIES.filter(h => h.category === 'craft_making'
    && (h.budget.monthly_recurring_min || h.starter_kit.some(k => k.approx_cost))).map(h => h.id)));
  console.log('Price import, dates and update scope passed.');
} finally {
  for (const f of [csv, db, patch]) if (existsSync(f)) unlinkSync(f);
  for (const d of ['src/data', 'src', 'data', '']) {
    const dir = join(cwd, d);
    if (existsSync(dir)) rmdirSync(dir);
  }
}
