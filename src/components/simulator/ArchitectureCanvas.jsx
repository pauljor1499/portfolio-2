import { Group, Text } from '@mantine/core'
import { byId, layers } from '../../data/simulator/technologies'
import Panel from './Panel'
import TechNode from './TechNode'
import Connector from './Connector'

const checks = { playwright: '↓ clicks through the screens', postman: '↓ sends requests to the API' }
const shipping = ['git', 'githubactions', 'docker']

function Empty() {
  return (
    <Text fz="xs" c="gray.6">
      Nothing selected
    </Text>
  )
}

function Layer({ id, active, children }) {
  const { label } = layers.find((layer) => layer.id === id)
  return (
    <div className={`sim-layer${active ? ' is-active' : ''}`} data-layer={id} data-active={active || undefined} role="group" aria-label={label}>
      <Text fz="xs" fw={600} c="gray.5" tt="uppercase">
        {label}
      </Text>
      {children}
    </div>
  )
}

export default function ArchitectureCanvas({ selection, step, stepKey, paused, onOpen }) {
  const inLayer = (id) => selection.map((techId) => byId[techId]).filter((tech) => tech.layer === id)
  const frontend = inLayer('frontend')
  const backend = inLayer('backend')
  const database = inLayer('database')
  const delivery = shipping.filter((id) => selection.includes(id))
  const tests = Object.keys(checks).filter((id) => selection.includes(id))
  const hasFramework = frontend.some((tech) => tech.slot === 'framework')
  const node = step?.at.node
  const edge = (name) => (step?.at.edge === name ? step.at.direction : null)
  const nodes = (list) => (list.length ? list.map((tech) => <TechNode key={tech.id} tech={tech} onOpen={onOpen} />) : <Empty />)

  return (
    <Panel title="Your architecture">
      <div className="sim-arch">
        <Layer id="testing">
          <div className="sim-tests">
            {tests.map((id) => (
              <div key={id}>
                <TechNode tech={byId[id]} onOpen={onOpen} />
                <Text fz="xs" c="gray.5">
                  {checks[id]}
                </Text>
              </div>
            ))}
            {!tests.length && <Empty />}
          </div>
        </Layer>

        <div className="sim-flow">
          <Layer id="frontend" active={node === 'frontend'}>
            {nodes(frontend)}
            {hasFramework && (
              <Text fz={11} c="gray.6">
                Built on HTML, CSS and JavaScript
              </Text>
            )}
          </Layer>
          <Connector forward="HTTP request" back="JSON response" connected={frontend.length > 0 && backend.length > 0} direction={edge('frontend-backend')} stepKey={stepKey} paused={paused} />
          <Layer id="backend" active={node === 'backend'}>
            {nodes(backend)}
          </Layer>
          <Connector forward="Query" back="Result" connected={backend.length > 0 && database.length > 0} direction={edge('backend-database')} stepKey={stepKey} paused={paused} />
          <Layer id="database" active={node === 'database'}>
            {nodes(database)}
          </Layer>
        </div>

        <Layer id="deployment">
          <Text fz="xs" c="gray.5">
            ↑ saves, packages and releases the application above
          </Text>
          <Group gap={6} justify="center">
            {delivery.map((id, i) => (
              <Group key={id} gap={6}>
                {i > 0 && (
                  <Text c="gray.6" aria-hidden="true">
                    →
                  </Text>
                )}
                <TechNode tech={byId[id]} onOpen={onOpen} />
              </Group>
            ))}
            {!delivery.length && <Empty />}
          </Group>
        </Layer>
      </div>
    </Panel>
  )
}
