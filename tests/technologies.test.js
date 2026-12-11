import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { byId, categories, groupByCategory, layers, technologies } from '../src/data/simulator/technologies.js'

test('every technology is complete and grouped', () => {
  assert.equal(technologies.length, 21)
  assert.deepEqual(groupByCategory().map((group) => group.items.length), [8, 6, 2, 5])
  for (const tech of technologies) {
    for (const field of ['name', 'summary', 'responsibility', 'why', 'without']) assert.ok(tech[field], `${tech.id}.${field}`)
    assert.ok(categories.some((c) => c.id === tech.category), `${tech.id} category`)
    assert.ok(layers.some((l) => l.id === tech.layer), `${tech.id} layer`)
    assert.ok(existsSync(new URL(`../public${tech.icon}`, import.meta.url)), `${tech.id} icon ${tech.icon}`)
    assert.ok(tech.integrates.length, `${tech.id} integrates`)
    for (const other of [...tech.integrates, ...tech.alternatives]) assert.ok(byId[other], `${tech.id} refers to ${other}`)
  }
})

test('grouping follows the data', () => {
  const groups = groupByCategory([...technologies, { id: 'new', category: 'database' }])
  assert.equal(groups.find((group) => group.id === 'database').items.at(-1).id, 'new')
})
