import { test } from 'node:test'
import assert from 'node:assert/strict'
import { add, applyFix, toggle, validate } from '../src/simulator/validate.js'
import { rules } from '../src/data/simulator/rules.js'
import { recipes } from '../src/data/simulator/recipes.js'

const full = ['react', 'python', 'fastapi', 'postgresql', 'postman', 'playwright', 'docker', 'git', 'githubactions']
const ids = (selection, kind = 'errors') => validate(selection)[kind].map((rule) => rule.id)
const without = (...drop) => full.filter((id) => !drop.includes(id))

const cases = {
  'no-frontend': without('react'),
  'no-backend': without('python', 'fastapi'),
  'fastapi-needs-python': [...without('python'), 'node'],
  'express-needs-node': [...without('fastapi'), 'express'],
  'nestjs-needs-node': [...without('fastapi'), 'nestjs'],
  'no-database': without('postgresql'),
  'actions-needs-git': without('git'),
  'python-without-framework': without('fastapi'),
  'node-without-framework': [...without('python', 'fastapi'), 'node'],
  'java-framework': [...without('python', 'fastapi'), 'java'],
  'two-styling': [...full, 'scss', 'tailwind'],
  'no-postman': without('postman'),
  'no-playwright': without('playwright'),
  'no-docker': without('docker'),
  'no-ci': without('githubactions'),
}

for (const rule of rules) {
  test(`rule ${rule.id} fires, explains and can be fixed`, () => {
    const selection = cases[rule.id]
    assert.ok(selection, 'rule has a test case')
    assert.ok(ids(selection, `${rule.kind}s`).includes(rule.id))
    assert.ok(rule.message.length > 20)
    if (rule.fix) assert.ok(!ids(applyFix(selection, rule.fix).selection, `${rule.kind}s`).includes(rule.id))
  })
}

test('a complete stack has no errors or hints', () => {
  assert.deepEqual(validate(full), { errors: [], hints: [] })
})

test('every recipe can run', () => {
  for (const recipe of recipes) assert.deepEqual(ids(recipe.technologies), [], recipe.id)
})

test('plain HTML and JavaScript count as a frontend', () => {
  assert.ok(!ids([...without('react'), 'html', 'javascript']).includes('no-frontend'))
})

test('a second pick in a single slot replaces the first and says why', () => {
  const result = add(['react'], 'vue')
  assert.deepEqual(result.selection, ['vue'])
  assert.match(result.notice, /Replaced React with Vue\.js/)
  assert.deepEqual(toggle(result.selection, 'vue').selection, [])
})
