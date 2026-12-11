// Deterministic playback of the Task Manager scenario. No clock, randomness or network.
import { byId } from '../data/simulator/technologies.js'
import { queries, rejectedSteps, successSteps, validators } from '../data/simulator/scenario.js'

export const MAX_TITLE = 60

export const initialState = { status: 'idle', steps: [], index: -1, tasks: [], pending: null }

const nameOf = (selection, slot) => byId[selection.find((id) => byId[id].slot === slot)]?.name

export function buildSteps(selection, rawTitle, taskId = 1) {
  const title = rawTitle.trim().slice(0, MAX_TITLE)
  const backendId = selection.find((id) => byId[id].slot === 'backendFramework')
  const databaseId = selection.find((id) => byId[id].slot === 'database')
  const context = {
    title,
    taskId,
    names: {
      frontend: nameOf(selection, 'framework') ?? 'JavaScript',
      backend: nameOf(selection, 'backendFramework') ?? nameOf(selection, 'language'),
      database: nameOf(selection, 'database'),
    },
    validator: validators[backendId] ?? validators.default,
    query: queries[databaseId],
  }
  return (title ? successSteps : rejectedSteps).map((step) => ({
    id: step.id,
    at: step.at,
    label: step.label,
    text: step.text(context),
    snippet: step.snippet(context),
  }))
}

// Moves one step on. Reaching the last step finishes the run and shows the stored task.
function advance(state, status) {
  const index = state.index + 1
  if (index < state.steps.length - 1) return { ...state, index, status }
  return {
    ...state,
    index,
    status: 'done',
    tasks: state.pending ? [...state.tasks, state.pending] : state.tasks,
    pending: null,
  }
}

const active = (state) => state.status === 'running' || state.status === 'paused'

export function engine(state, action) {
  switch (action.type) {
    case 'submit': {
      if (active(state)) return state
      const title = action.title.trim().slice(0, MAX_TITLE)
      const id = state.tasks.length + 1
      return {
        ...state,
        status: action.paused ? 'paused' : 'running',
        steps: buildSteps(action.selection, title, id),
        index: 0,
        pending: title ? { id, title } : null,
      }
    }
    case 'tick':
      return state.status === 'running' ? advance(state, 'running') : state
    case 'step':
      return active(state) ? advance(state, 'paused') : state
    case 'pause':
      return state.status === 'running' ? { ...state, status: 'paused' } : state
    case 'play':
      return state.status === 'paused' ? { ...state, status: 'running' } : state
    // The architecture changed: drop the run, keep the saved tasks.
    case 'abort':
      return state.status === 'idle' ? state : { ...initialState, tasks: state.tasks }
    case 'reset':
      return initialState
    default:
      return state
  }
}
