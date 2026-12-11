import { useEffect, useRef, useState } from 'react'
import { ActionIcon, Loader, SegmentedControl, Text, TextInput } from '@mantine/core'
import { IconCircleCheck, IconPlus } from '@tabler/icons-react'
import { MAX_TITLE } from '../../simulator/engine'
import Panel from './Panel'

const devices = [
  { value: 'desktop', label: 'Desktop' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'phone', label: 'Phone' },
]

// The window, tablet or handset around the app. Decoration only.
function Chrome({ device }) {
  if (device !== 'desktop')
    return (
      <div className="sim-statusbar" aria-hidden="true">
        <span>9:41</span>
        <span className={device === 'phone' ? 'sim-notch' : 'sim-camera'} />
        <span className="sim-battery" />
      </div>
    )
  return (
    <div className="sim-titlebar" aria-hidden="true">
      <span className="sim-dot" />
      <span className="sim-dot" />
      <span className="sim-dot" />
      <span className="sim-address mono">task-manager.demo</span>
    </div>
  )
}

// What the app tells its user while each step of a run is happening.
const waiting = {
  enter: 'Sending…',
  post: 'Sending…',
  validate: 'Checking…',
  query: 'Saving…',
  store: 'Saving…',
  result: 'Waiting for reply…',
  response: 'Waiting for reply…',
}

export default function DemoApp({ title, onTitle, onAdd, canAdd, tasks, rejected, loading }) {
  // Starts as the kind of device the visitor is likely holding.
  const [device, setDevice] = useState(() => (window.matchMedia('(max-width: 48em)').matches ? 'phone' : 'desktop'))
  const list = useRef(null)
  const busy = Boolean(loading)

  // Keeps the newest row visible by scrolling the app's list only, never the page.
  useEffect(() => {
    list.current.scrollTop = list.current.scrollHeight
  }, [busy, tasks.length])

  return (
    <Panel title="Task Manager (demo app)">
      <SegmentedControl size="xs" mt="sm" fullWidth data={devices} value={device} onChange={setDevice} aria-label="Preview device" />

      <div className={`sim-device is-${device}`} data-testid="device">
        <Chrome device={device} />
        <div className={`sim-screen${loading?.paused ? ' is-paused' : ''}`} aria-busy={Boolean(loading)}>
          <div className="sim-app-header">
            <Text fw={700} c="gray.0">
              My Tasks
            </Text>
            <Text fz="xs" c="cyan.4" className="mono">
              {tasks.length} saved
            </Text>
          </div>

          {loading && <div className="sim-loading-bar" aria-hidden="true" />}

          <div className="sim-app-list" ref={list}>
            {tasks.length > 0 && (
              <ul aria-label="Saved tasks">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <IconCircleCheck size={18} aria-hidden="true" />
                    <span>{task.title}</span>
                  </li>
                ))}
              </ul>
            )}
            {loading && (
              <div className="sim-pending" data-testid="pending">
                <Loader size={16} color="cyan" />
                <div>
                  {loading.title ? <span>{loading.title}</span> : <span className="sim-skeleton" />}
                  <Text fz="xs" c="cyan.4" className="mono">
                    {waiting[loading.step]}
                  </Text>
                </div>
              </div>
            )}
            {!tasks.length && !loading && (
              <Text fz="sm" c="gray.6" ta="center" py="md">
                No tasks yet
              </Text>
            )}
          </div>

          <form
            className="sim-app-form"
            onSubmit={(event) => {
              event.preventDefault()
              if (canAdd) onAdd()
            }}
          >
            {rejected && (
              <Text fz="xs" c="red.4" mb={6} role="alert">
                Title is required. Nothing was saved.
              </Text>
            )}
            <div className="sim-app-row">
              <TextInput
                aria-label="New task"
                placeholder="What needs doing?"
                value={title}
                maxLength={MAX_TITLE}
                radius={device === 'desktop' ? 'md' : 'xl'}
                onChange={(event) => onTitle(event.currentTarget.value)}
              />
              <ActionIcon type="submit" size={36} radius="xl" color="cyan" c="#000" disabled={!canAdd} loading={Boolean(loading)} aria-label="Add task">
                <IconPlus size={18} />
              </ActionIcon>
            </div>
          </form>
        </div>
        {device !== 'desktop' && <span className="sim-homebar" aria-hidden="true" />}
      </div>
    </Panel>
  )
}
