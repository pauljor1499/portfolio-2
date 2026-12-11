import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fullStackChallenge, randomChallenges } from '../src/data/simulator/challenges.js'
import { recipes } from '../src/data/simulator/recipes.js'
import { isMet, noFacts, pickChallenge, progress, recordCompleted, recordOpened, recordRun } from '../src/simulator/game.js'

const solutions = {
  'full-stack': ['react', 'python', 'postgresql'],
  'js-document': ['react', 'node', 'express', 'mongodb'],
  'python-sql': ['react', 'python', 'fastapi', 'postgresql'],
  'no-framework': ['html', 'javascript', 'java', 'mongodb'],
  'well-tested': ['react', 'python', 'postgresql', 'postman', 'playwright'],
  'ship-it': ['react', 'python', 'postgresql', 'git', 'githubactions', 'docker'],
}

test('every challenge can be met, and not with an empty canvas', () => {
  for (const challenge of [fullStackChallenge, ...randomChallenges]) {
    assert.ok(isMet(challenge, solutions[challenge.id]), challenge.id)
    assert.ok(!isMet(challenge, []), challenge.id)
  }
})

test('a random challenge never repeats the previous one', () => {
  for (const value of [0, 0.5, 0.999]) assert.notEqual(pickChallenge('python-sql', () => value).id, 'python-sql')
})

test('recipes, challenges and badges add up to progress', () => {
  assert.deepEqual(progress(noFacts), { earned: [], percent: 0 })
  let facts = recordRun(noFacts, recipes[0].technologies, true)
  assert.deepEqual(progress(facts).earned, ['first-request', 'quality', 'shipper'])
  facts = recordRun(facts, [], false)
  facts = recordCompleted(recordCompleted(facts, 'full-stack'), 'ship-it')
  for (const id of ['react', 'react', 'python', 'git']) facts = recordOpened(facts, id)
  assert.equal(progress(facts).percent, 100)
})
