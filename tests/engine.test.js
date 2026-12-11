import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSteps, engine, initialState } from '../src/simulator/engine.js'

const selection = ['react', 'python', 'fastapi', 'postgresql']
const submit = (state, title, paused) => engine(state, { type: 'submit', title, selection, paused })
const finish = (state) => {
  while (state.status === 'running') state = engine(state, { type: 'tick' })
  return state
}

test('plays eight steps in order and stores the task at the end', () => {
  let state = submit(initialState, 'Buy milk')
  assert.deepEqual(state.steps.map((s) => s.id), ['enter', 'post', 'validate', 'query', 'store', 'result', 'response', 'update'])
  assert.equal(state.tasks.length, 0)
  state = finish(state)
  assert.equal(state.index, 7)
  assert.equal(state.status, 'done')
  assert.deepEqual(state.tasks, [{ id: 1, title: 'Buy milk' }])
})

test('pause, step and reset', () => {
  let state = engine(submit(initialState, 'Buy milk'), { type: 'pause' })
  assert.equal(engine(state, { type: 'tick' }).index, 0)
  state = engine(state, { type: 'step' })
  assert.equal(state.index, 1)
  assert.equal(state.status, 'paused')
  assert.equal(engine(state, { type: 'play' }).status, 'running')
  assert.equal(submit(state, 'Another'), state)
  assert.deepEqual(engine(state, { type: 'reset' }), initialState)
})

test('a run can start paused for stepping', () => {
  assert.equal(submit(initialState, 'Buy milk', true).status, 'paused')
})

test('same input gives the same steps', () => {
  assert.deepEqual(buildSteps(selection, 'Buy milk'), buildSteps(selection, 'Buy milk'))
})

test('rejects an empty title and stores nothing', () => {
  const state = finish(submit(initialState, '   '))
  assert.deepEqual(state.steps.map((s) => s.id), ['enter', 'post', 'validate', 'response', 'update'])
  assert.match(state.steps[3].snippet, /400 Bad Request/)
  assert.equal(state.tasks.length, 0)
})

test('wording follows the selected technologies', () => {
  const mongo = buildSteps(['vue', 'node', 'express', 'mongodb'], 'Buy milk')
  assert.match(mongo[3].snippet, /insertOne/)
  assert.match(mongo[1].text, /Vue\.js sends the task to Express\.js/)
  assert.match(buildSteps(selection, "Bob's task")[3].snippet, /'Bob''s task'/)
})

test('changing the architecture drops the run but keeps saved tasks', () => {
  const state = engine(finish(submit(initialState, 'Buy milk')), { type: 'abort' })
  assert.equal(state.status, 'idle')
  assert.equal(state.tasks.length, 1)
})
