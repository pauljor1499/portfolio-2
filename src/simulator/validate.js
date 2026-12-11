// Pure selection logic: no React, so Node can test it directly.
import { byId, singleSlots, technologies } from '../data/simulator/technologies.js'
import { rules } from '../data/simulator/rules.js'

export const matchers = (selection) => ({
  has: (id) => selection.includes(id),
  any: (slot) => selection.some((id) => byId[id]?.slot === slot),
})

const inCatalogueOrder = (ids) => technologies.filter((item) => ids.includes(item.id)).map((item) => item.id)

// Adds a technology, replacing the current one if its slot only holds one.
export function add(selection, id) {
  const { slot, name } = byId[id]
  if (selection.includes(id)) return { selection, notice: null }
  const replaced = singleSlots[slot] ? selection.find((other) => byId[other].slot === slot) : undefined
  return {
    selection: inCatalogueOrder([...selection.filter((other) => other !== replaced), id]),
    notice: replaced ? `Replaced ${byId[replaced].name} with ${name}: ${singleSlots[slot]}.` : null,
  }
}

export function toggle(selection, id) {
  if (selection.includes(id)) return { selection: selection.filter((other) => other !== id), notice: null }
  return add(selection, id)
}

export function applyFix(selection, fix) {
  return fix.add.reduce((result, id) => add(result.selection, id), { selection, notice: null })
}

export function validate(selection) {
  const { has, any } = matchers(selection)
  const found = rules.filter((rule) => rule.when(has, any))
  return {
    errors: found.filter((rule) => rule.kind === 'error'),
    hints: found.filter((rule) => rule.kind === 'hint'),
  }
}
