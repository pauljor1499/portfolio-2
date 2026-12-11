import { useEffect, useRef } from 'react'
import { Text } from '@mantine/core'
import { layers } from '../../data/simulator/technologies'
import Panel from './Panel'

const layerName = (id) => layers.find((layer) => layer.id === id).label

// Where a step happens: one layer, or the trip from one layer to the next.
function area({ node, edge, direction }) {
  if (node) return layerName(node)
  const ends = edge.split('-')
  if (direction === 'back') ends.reverse()
  return ends.map(layerName).join(' → ')
}

export default function EventLog({ steps, index }) {
  const box = useRef(null)
  const shown = steps.slice(0, index + 1)

  useEffect(() => {
    box.current.scrollTop = box.current.scrollHeight
  }, [index, steps])

  return (
    <Panel title="What is happening">
      <div ref={box} className="sim-log" role="log" aria-live="polite" aria-label="Event log" tabIndex={0}>
        {!shown.length && (
          <Text fz="sm" c="gray.6">
            Add a task to see what happens behind the scenes.
          </Text>
        )}
        <ol>
          {shown.map((step, i) => (
            <li key={step.id} className={i === index ? 'is-current' : undefined}>
              <Text fz={11} c="gray.6" tt="uppercase" className="mono" data-testid="step-area">
                {area(step.at)}
              </Text>
              <Text fz="md" fw={600} c="gray.0">
                {i + 1}. {step.label}
              </Text>
              <Text fz="md" c="gray.4">
                {step.text}
              </Text>
              <pre className="mono">{step.snippet}</pre>
            </li>
          ))}
        </ol>
      </div>
      <Text fz={11} c="gray.6" mt={6}>
        Requests and queries are illustrations, not real traffic.
      </Text>
    </Panel>
  )
}
