// Challenges and badges. State lives in memory only.
import { badges, fullStackChallenge, randomChallenges } from '../data/simulator/challenges.js'
import { matchers, validate } from './validate.js'

export const noFacts = { ran: false, rejected: false, tested: false, shipped: false, completed: [], opened: [] }

export function isMet(challenge, selection) {
  const { has, any } = matchers(selection)
  return validate(selection).errors.length === 0 && challenge.test(has, any)
}

export function pickChallenge(previousId, random = Math.random) {
  const pool = randomChallenges.filter((challenge) => challenge.id !== previousId)
  return pool[Math.floor(random() * pool.length)]
}

export const challengeById = (id) => [fullStackChallenge, ...randomChallenges].find((challenge) => challenge.id === id)

export function recordRun(facts, selection, succeeded) {
  if (!succeeded) return { ...facts, rejected: true }
  const { has } = matchers(selection)
  return {
    ...facts,
    ran: true,
    tested: facts.tested || (has('postman') && has('playwright')),
    shipped: facts.shipped || (has('git') && has('githubactions') && has('docker')),
  }
}

const addOnce = (list, value) => (list.includes(value) ? list : [...list, value])

export const recordCompleted = (facts, id) => ({ ...facts, completed: addOnce(facts.completed, id) })
export const recordOpened = (facts, id) => ({ ...facts, opened: addOnce(facts.opened, id) })

export function progress(facts) {
  const earned = badges.filter((badge) => badge.test(facts)).map((badge) => badge.id)
  return { earned, percent: Math.round((earned.length / badges.length) * 100) }
}
