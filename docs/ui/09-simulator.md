# 9. "How It Works" simulator

Opened from the **How It Works** nav link. A frontend-only simulation: nothing is sent or saved, and the page says so.

## Elements

| Element | Look and behaviour |
| --- | --- |
| Header | Eyebrow `// Interactive`, h1 **How Web Development Works**, one sentence, yellow outline notice |
| Layout | Recipes and challenges strip; then technologies (a third) beside the canvas (two thirds); then playback controls and, side by side from 768px, the demo app and event log, each 560px tall (440px stacked). One column on small screens |
| Technologies | 21 toggle chips in four groups. Picking a second framework, language, backend framework or database replaces the first and says why |
| Canvas | Testing on top, then Frontend, API and Database joined by labelled two-way links, then Deployment. Stacked below 768px. Each technology opens a details dialog |
| Checks | Red box for problems that block Run, with one-click fixes; collapsed suggestions otherwise |
| Playback | Run / Resume, Pause, Step, Reset and a "Step n of 8" line; one step every 1.6s, stopped while the tab is hidden |
| Motion | The active layer glows; a packet travels the active link. Nothing loops while idle |
| Demo app and log | A Desktop / Tablet / Phone switch shows the app in a browser window, a tablet or a handset (phone first on narrow screens). Add a task (60 characters at most); an empty title is rejected. The log explains each step with an illustrative request or query, under a small gray line naming the layer (or the two layers) it happens in |
| Loading | While a task is on its way the demo app shows a sliding progress line, a dashed row with a spinner and a status (Sending, Checking, Saving, Waiting for reply) and a spinner on the add button; all of it freezes when paused |
| Game | Three recipes, a full-stack challenge, random challenges, seven badges and a progress bar, kept until the view is left |
| Lifecycle | Eight numbered stages with Previous and Next |

## Checklist

- [ ] React + FastAPI is selected on arrival and Run works
- [ ] A run shows eight steps and adds the task to the list
- [ ] Node.js with FastAPI blocks Run and offers a fix
- [ ] Choosing a portfolio nav link returns to that section

## Source (use exactly as written)

### `src/components/simulator/ArchitectureCanvas.jsx`

````jsx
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
````

### `src/components/simulator/Connector.jsx`

````jsx
// A two-way link between two layers. A packet travels along it only while a step uses it.
export default function Connector({ forward, back, connected, direction, stepKey, paused }) {
  return (
    <div className={`sim-link${connected ? '' : ' is-missing'}${direction ? ' is-active' : ''}`}>
      <span className="sim-link-label">
        {forward} <span className="sim-wide">→</span>
        <span className="sim-narrow">↓</span>
      </span>
      <span className="sim-line">
        {direction && (
          <span key={stepKey} className={`sim-track is-${direction}`} style={{ animationPlayState: paused ? 'paused' : 'running' }}>
            <span className="sim-packet" data-testid="packet" />
          </span>
        )}
      </span>
      <span className="sim-link-label">
        <span className="sim-wide">←</span>
        <span className="sim-narrow">↑</span> {back}
      </span>
    </div>
  )
}
````

### `src/components/simulator/DemoApp.jsx`

````jsx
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
````

### `src/components/simulator/EventLog.jsx`

````jsx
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
````

### `src/components/simulator/GamePanel.jsx`

````jsx
import { Badge, Button, Grid, Group, Progress, Text } from '@mantine/core'
import { badges, fullStackChallenge } from '../../data/simulator/challenges'
import { recipes } from '../../data/simulator/recipes'
import { isMet, progress } from '../../simulator/game'
import Panel from './Panel'

const sameSet = (a, b) => a.length === b.length && a.every((id) => b.includes(id))

export default function GamePanel({ selection, challenge, facts, onRecipe, onFullStack, onRandom }) {
  const { earned, percent } = progress(facts)
  const current = recipes.find((recipe) => sameSet(recipe.technologies, selection))
  const met = challenge && isMet(challenge, selection)
  const next = badges.find((badge) => !earned.includes(badge.id))

  return (
    <Grid gap="md">
      <Grid.Col span={{ base: 12, md: 4 }}>
        <Panel title="Recipes" h="100%">
          <Group gap="xs" mt="sm">
            {recipes.map((recipe) => (
              <Button
                key={recipe.id}
                size="xs"
                color="cyan"
                variant={current === recipe ? 'filled' : 'default'}
                c={current === recipe ? '#000' : undefined}
                aria-pressed={current === recipe}
                onClick={() => onRecipe(recipe)}
              >
                {recipe.name}
              </Button>
            ))}
          </Group>
          <Text fz="xs" c="gray.5" mt={6} mih={18}>
            {current ? current.origin : 'Your own combination'}
          </Text>
        </Panel>
      </Grid.Col>

      <Grid.Col span={{ base: 12, md: 8 }}>
        <Panel title="Challenges" h="100%">
          <Group gap="xs" mt="sm">
            <Button size="xs" variant="outline" color="cyan.4" onClick={onFullStack}>
              {fullStackChallenge.title}
            </Button>
            <Button size="xs" variant="outline" color="cyan.4" onClick={onRandom}>
              Random challenge
            </Button>
          </Group>
          {challenge && (
            <div role="status">
              <Text fz="sm" fw={600} c="gray.0" mt="sm">
                {challenge.title}
              </Text>
              <Text fz="sm" c="gray.4">
                {challenge.goal}
              </Text>
              <Text fz="sm" c={met ? 'teal.4' : 'yellow.4'}>
                {met ? '✓ Challenge complete' : 'Not there yet'}
              </Text>
            </div>
          )}
          <Group justify="space-between" mt="md" mb={4}>
            <Text fz="xs" c="gray.5">
              Progress
            </Text>
            <Text fz="xs" c="gray.5">
              {earned.length} of {badges.length} badges
            </Text>
          </Group>
          <Progress value={percent} color="cyan" aria-label="Progress" />
          <Group gap={6} mt="sm">
            {badges.map((badge) => {
              const has = earned.includes(badge.id)
              return (
                <Badge
                  key={badge.id}
                  tt="none"
                  variant={has ? 'filled' : 'outline'}
                  color={has ? 'cyan' : 'gray'}
                  c={has ? '#000' : undefined}
                  data-earned={has || undefined}
                  title={badge.how}
                  aria-label={`${badge.name}: ${has ? 'earned' : badge.how}`}
                >
                  {badge.name}
                </Badge>
              )
            })}
          </Group>
          <Text fz="xs" c="gray.5" mt="xs">
            {next ? `Next badge, ${next.name}: ${next.how.toLowerCase()}.` : 'You earned every badge.'}
          </Text>
        </Panel>
      </Grid.Col>
    </Grid>
  )
}
````

### `src/components/simulator/Lifecycle.jsx`

````jsx
import { useState } from 'react'
import { Button, Group, Text, Title, UnstyledButton } from '@mantine/core'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { stages } from '../../data/simulator/lifecycle'
import { byId } from '../../data/simulator/technologies'
import Panel from './Panel'
import Logo from './Logo'

export default function Lifecycle() {
  const [index, setIndex] = useState(0)
  const stage = stages[index]

  return (
    <Panel title="From idea to running product" mt="xl">
      <ol className="sim-stages">
        {stages.map((item, i) => (
          <li key={item.id} className={i <= index ? 'is-reached' : undefined}>
            <UnstyledButton className="sim-stage" aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)}>
              <span className="sim-stage-number">{i + 1}</span>
              {item.title}
            </UnstyledButton>
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        <div key={stage.id} className="sim-stage-detail">
          <Title order={3} fz="lg" c="gray.0">
            {stage.title}
          </Title>
          <Text c="gray.3" mt={4}>
            {stage.what}
          </Text>
          <Text c="cyan.4" fz="sm" mt={4}>
            What it adds: {stage.adds}
          </Text>
          <Group gap="xs" mt="sm">
            {stage.tools.map((id) => (
              <span key={id} className="sim-chip is-static">
                <Logo tech={byId[id]} />
                {byId[id].name}
              </span>
            ))}
          </Group>
        </div>
      </div>
      <Group justify="space-between" mt="md">
        <Button size="xs" variant="default" leftSection={<IconArrowLeft size={14} />} disabled={index === 0} onClick={() => setIndex(index - 1)}>
          Previous
        </Button>
        <Button size="xs" variant="default" rightSection={<IconArrowRight size={14} />} disabled={index === stages.length - 1} onClick={() => setIndex(index + 1)}>
          Next stage
        </Button>
      </Group>
    </Panel>
  )
}
````

### `src/components/simulator/Logo.jsx`

````jsx
// Most logos need a light tile on the dark theme; the white GitHub mark needs a dark one.
export default function Logo({ tech }) {
  return (
    <span className={`sim-logo${tech.icon.endsWith('/github.png') ? ' is-dark' : ''}`}>
      <img src={tech.icon} alt="" />
    </span>
  )
}
````

### `src/components/simulator/Panel.jsx`

````jsx
import { Card } from '@mantine/core'
import { Heading } from '../dialog'

export default function Panel({ title, children, ...props }) {
  return (
    <Card component="section" aria-label={title} padding="md" radius="md" withBorder bg="dark.8" className="sim-panel" {...props}>
      <Heading>{title}</Heading>
      {children}
    </Card>
  )
}
````

### `src/components/simulator/PlaybackControls.jsx`

````jsx
import { Button, Group, Text } from '@mantine/core'
import { IconPlayerPause, IconPlayerPlay, IconPlayerSkipForward, IconRefresh } from '@tabler/icons-react'

export default function PlaybackControls({ run, blocked, onRun, onPause, onStep, onReset }) {
  const { status, index, steps } = run
  const step = steps[index]

  return (
    <div>
      <Group gap="xs">
        <Button size="xs" variant="light" color="cyan" leftSection={<IconPlayerPlay size={14} />} onClick={onRun} disabled={blocked || status === 'running'}>
          {status === 'paused' ? 'Resume' : 'Run'}
        </Button>
        <Button size="xs" variant="light" color="cyan" leftSection={<IconPlayerPause size={14} />} onClick={onPause} disabled={status !== 'running'}>
          Pause
        </Button>
        <Button size="xs" variant="light" color="cyan" leftSection={<IconPlayerSkipForward size={14} />} onClick={onStep} disabled={blocked}>
          Step
        </Button>
        <Button size="xs" variant="subtle" color="gray" leftSection={<IconRefresh size={14} />} onClick={onReset}>
          Reset
        </Button>
      </Group>
      <Text fz="sm" c="cyan.4" className="mono" mt={6} data-testid="step-status">
        {step ? `Step ${index + 1} of ${steps.length}: ${step.label}${status === 'paused' ? ' (paused)' : ''}` : 'Ready'}
      </Text>
    </div>
  )
}
````

### `src/components/simulator/SimulatorView.jsx`

````jsx
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Badge, Box, Container, Grid, Stack, Text, Title } from '@mantine/core'
import { useDocumentVisibility } from '@mantine/hooks'
import { recipes } from '../../data/simulator/recipes'
import { fullStackChallenge } from '../../data/simulator/challenges'
import { engine, initialState } from '../../simulator/engine'
import { applyFix, toggle, validate } from '../../simulator/validate'
import { isMet, noFacts, pickChallenge, recordCompleted, recordOpened, recordRun } from '../../simulator/game'
import TechPalette from './TechPalette'
import ArchitectureCanvas from './ArchitectureCanvas'
import ValidationPanel from './ValidationPanel'
import DemoApp from './DemoApp'
import PlaybackControls from './PlaybackControls'
import EventLog from './EventLog'
import GamePanel from './GamePanel'
import Lifecycle from './Lifecycle'
import TechDetails from './TechDetails'
import './simulator.css'

const STEP_MS = 1600

const stored = (run) => run.steps.some((step) => step.id === 'store')

export default function SimulatorView() {
  const [selection, setSelection] = useState(recipes[0].technologies)
  const [notice, setNotice] = useState(null)
  const [title, setTitle] = useState('Buy milk')
  const [run, setRun] = useState(initialState)
  const [facts, setFacts] = useState(noFacts)
  const [challenge, setChallenge] = useState(null)
  const [openId, setOpenId] = useState(null)
  const visibility = useDocumentVisibility()
  const heading = useRef(null)

  const { errors, hints } = validate(selection)
  const blocked = errors.length > 0
  const active = run.status === 'running' || run.status === 'paused'

  const send = (action) => {
    const next = engine(run, action)
    setRun(next)
    if (next.status === 'done' && run.status !== 'done') setFacts((current) => recordRun(current, selection, stored(next)))
  }

  const tick = useEffectEvent(() => send({ type: 'tick' }))

  useEffect(() => {
    heading.current.focus({ preventScroll: true })
  }, [])

  // One timer drives playback; it stops while paused or while the tab is hidden.
  useEffect(() => {
    if (run.status !== 'running' || visibility !== 'visible') return undefined
    const timer = setTimeout(() => tick(), STEP_MS)
    return () => clearTimeout(timer)
  }, [run, visibility])

  const change = (next, message = null, goal = challenge) => {
    setSelection(next)
    setNotice(message)
    setRun((current) => engine(current, { type: 'abort' }))
    if (goal && isMet(goal, next)) setFacts((current) => recordCompleted(current, goal.id))
  }

  const startChallenge = (next) => {
    setChallenge(next)
    change([], 'Canvas cleared. Build it from scratch.', next)
  }

  const submit = (paused = false) => send({ type: 'submit', title, selection, paused })

  const open = (id) => {
    send({ type: 'pause' })
    setOpenId(id)
    setFacts((current) => recordOpened(current, id))
  }

  return (
    <Box component="main" className="sim">
      <Container size="xl" py="xl">
        <Stack gap={6} align="center" ta="center" mb="xl">
          <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 3 }}>
            {'// Interactive'}
          </Text>
          <Title order={1} fz={{ base: 28, sm: 40 }} c="gray.0" ref={heading} tabIndex={-1}>
            How Web Development Works
          </Title>
          <Text c="gray.4" maw={620}>
            Pick the parts, then add a task and watch it travel from the screen to the database and back.
          </Text>
          <Badge variant="outline" color="yellow" size="lg" tt="none" mt={4}>
            Simulation: nothing is sent or saved
          </Badge>
        </Stack>

        <GamePanel
          selection={selection}
          challenge={challenge}
          facts={facts}
          onRecipe={(recipe) => change(recipe.technologies)}
          onFullStack={() => startChallenge(fullStackChallenge)}
          onRandom={() => startChallenge(pickChallenge(challenge?.id))}
        />

        <Grid gap="md" mt="md">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <TechPalette
              selection={selection}
              notice={notice}
              onToggle={(id) => {
                const result = toggle(selection, id)
                change(result.selection, result.notice)
              }}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 8 }}>
            <Stack gap="md">
              <ArchitectureCanvas
                selection={selection}
                step={run.steps[run.index]}
                stepKey={run.index}
                paused={run.status !== 'running' || visibility !== 'visible'}
                onOpen={open}
              />
              <ValidationPanel
                errors={errors}
                hints={hints}
                onFix={(fix) => {
                  const result = applyFix(selection, fix)
                  change(result.selection, result.notice)
                }}
              />
            </Stack>
          </Grid.Col>
        </Grid>

        <Stack gap="md" mt="md">
          <PlaybackControls
            run={run}
            blocked={blocked}
            onRun={() => (run.status === 'paused' ? send({ type: 'play' }) : submit())}
            onPause={() => send({ type: 'pause' })}
            onStep={() => (active ? send({ type: 'step' }) : submit(true))}
            onReset={() => send({ type: 'reset' })}
          />
          <Grid gap="md" className="sim-live">
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <DemoApp
                title={title}
                onTitle={setTitle}
                onAdd={() => submit()}
                canAdd={!blocked && !active}
                tasks={run.tasks}
                rejected={run.status === 'done' && !stored(run)}
                loading={
                  active
                    ? { step: run.steps[run.index].id, title: run.pending?.title, paused: run.status === 'paused' || visibility !== 'visible' }
                    : null
                }
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <EventLog steps={run.steps} index={run.index} />
            </Grid.Col>
          </Grid>
        </Stack>

        <Lifecycle />
      </Container>
      <TechDetails id={openId} onClose={() => setOpenId(null)} />
    </Box>
  )
}
````

### `src/components/simulator/TechDetails.jsx`

````jsx
import { Badge, Group, Stack, Text } from '@mantine/core'
import { byId, categories } from '../../data/simulator/technologies'
import { NeonModal, Heading } from '../dialog'
import Logo from './Logo'

function Names({ ids }) {
  if (!ids.length)
    return (
      <Text fz="sm" c="gray.5">
        None in this inventory.
      </Text>
    )
  return (
    <Group gap="xs">
      {ids.map((id) => (
        <Badge key={id} variant="light" color="cyan" tt="none">
          {byId[id].name}
        </Badge>
      ))}
    </Group>
  )
}

export default function TechDetails({ id, onClose }) {
  const tech = byId[id]

  return (
    <NeonModal
      opened={Boolean(tech)}
      onClose={onClose}
      title={
        tech && (
          <Group gap="sm">
            <Logo tech={tech} />
            <Text fw={700} fz="lg" c="gray.0">
              {tech.name}
            </Text>
            <Badge variant="outline" color="gray" tt="none">
              {categories.find((category) => category.id === tech.category).label}
            </Badge>
          </Group>
        )
      }
    >
      {tech && (
        <Stack gap="sm">
          <Text fz="sm" c="gray.3">
            {tech.summary}
          </Text>
          {[
            ['What it does', tech.responsibility],
            ['Why it is needed', tech.why],
            ['If it is removed', tech.without],
          ].map(([heading, text]) => (
            <div key={heading}>
              <Heading>{heading}</Heading>
              <Text fz="sm" c="gray.3">
                {text}
              </Text>
            </div>
          ))}
          <Heading>Works with</Heading>
          <Names ids={tech.integrates} />
          <Heading>Alternatives in my stack</Heading>
          <Names ids={tech.alternatives} />
        </Stack>
      )}
    </NeonModal>
  )
}
````

### `src/components/simulator/TechNode.jsx`

````jsx
import { UnstyledButton } from '@mantine/core'
import Logo from './Logo'

export default function TechNode({ tech, onOpen }) {
  return (
    <UnstyledButton className="sim-node" onClick={() => onOpen(tech.id)} aria-label={`About ${tech.name}`} aria-haspopup="dialog">
      <Logo tech={tech} />
      {tech.name}
    </UnstyledButton>
  )
}
````

### `src/components/simulator/TechPalette.jsx`

````jsx
import { Group, Stack, Text, UnstyledButton } from '@mantine/core'
import { groupByCategory } from '../../data/simulator/technologies'
import Panel from './Panel'
import Logo from './Logo'

export default function TechPalette({ selection, notice, onToggle }) {
  return (
    <Panel title="Technologies">
      <Stack gap="sm" mt="sm">
        {groupByCategory().map((group) => (
          <div key={group.id} role="group" aria-label={group.label}>
            <Text fz="xs" fw={600} c="gray.5" tt="uppercase" mb={6}>
              {group.label}
            </Text>
            <Group gap={6}>
              {group.items.map((tech) => (
                <UnstyledButton key={tech.id} className="sim-chip" aria-pressed={selection.includes(tech.id)} onClick={() => onToggle(tech.id)}>
                  <Logo tech={tech} />
                  {tech.name}
                </UnstyledButton>
              ))}
            </Group>
          </div>
        ))}
        <Text fz="xs" c="yellow.4" role="status" mih={18}>
          {notice}
        </Text>
      </Stack>
    </Panel>
  )
}
````

### `src/components/simulator/ValidationPanel.jsx`

````jsx
import { Alert, Button, Group, Stack, Text } from '@mantine/core'

function Finding({ rule, onFix }) {
  return (
    <Group justify="space-between" wrap="nowrap" align="center" gap="sm">
      <Text fz="sm" c="gray.3">
        {rule.message}
      </Text>
      {rule.fix && (
        <Button size="compact-xs" variant="outline" color="cyan.4" onClick={() => onFix(rule.fix)} style={{ flexShrink: 0 }}>
          {rule.fix.label}
        </Button>
      )}
    </Group>
  )
}

export default function ValidationPanel({ errors, hints, onFix }) {
  return (
    <Stack gap="xs" aria-live="polite">
      {errors.length > 0 ? (
        <Alert color="red" title="This will not run yet" variant="light">
          <Stack gap="xs">
            {errors.map((rule) => (
              <Finding key={rule.id} rule={rule} onFix={onFix} />
            ))}
          </Stack>
        </Alert>
      ) : (
        <Text fz="sm" c="teal.4">
          ✓ These parts fit together. Add a task to see them work.
        </Text>
      )}
      {hints.length > 0 && (
        <details className="sim-hints">
          <summary>
            {hints.length} {hints.length === 1 ? 'suggestion' : 'suggestions'}
          </summary>
          <Stack gap="xs" mt="xs">
            {hints.map((rule) => (
              <Finding key={rule.id} rule={rule} onFix={onFix} />
            ))}
          </Stack>
        </details>
      )}
    </Stack>
  )
}
````

### `src/components/simulator/simulator.css`

````css
/* Simulator view. Looping animation runs only while a step is travelling. */
.sim {
  min-height: 90vh;
  background: radial-gradient(circle at 50% 0, rgba(10, 247, 235, 0.1), transparent 55%), #000;
}

.sim-panel {
  border-color: var(--mantine-color-dark-4);
  min-width: 0;
}

.sim button:focus-visible,
.sim [tabindex]:focus-visible,
.sim summary:focus-visible {
  outline: 2px solid #0af7eb;
  outline-offset: 2px;
}

.sim h1:focus {
  outline: none;
}

.sim-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 5px;
  background: #f8f9fa;
}

.sim-logo img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.sim-logo.is-dark {
  background: #24292f;
}

.sim-chip,
.sim-node {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 5px;
  border: 1px solid var(--mantine-color-dark-4);
  border-radius: 8px;
  font-size: 13px;
  color: #dee2e6;
  transition: border-color 150ms ease;
}

.sim-chip:not(.is-static):hover,
.sim-node:hover {
  border-color: rgba(10, 247, 235, 0.6);
}

.sim-chip[aria-pressed='true'] {
  border-color: #0af7eb;
  background: rgba(10, 247, 235, 0.14);
  box-shadow: 0 0 10px rgba(10, 247, 235, 0.25);
}

.sim-node {
  background: #000;
}

/* canvas: a column on narrow screens, a row of three layers on wider ones */
.sim-arch {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
}

.sim-layer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 10px;
  border: 1px dashed var(--mantine-color-dark-4);
  border-radius: 12px;
  text-align: center;
  transition:
    box-shadow 200ms ease,
    border-color 200ms ease;
}

.sim-layer.is-active {
  border: 1px solid #0af7eb;
  box-shadow: 0 0 24px rgba(10, 247, 235, 0.45);
}

.sim-tests {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 12px;
  width: 100%;
}

.sim-flow {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

@media (max-width: 47.99em) {
  .sim-flow > .sim-layer {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    padding: 8px;
  }

  .sim-flow > .sim-layer > p {
    flex-basis: 100%;
  }
}

.sim-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  font-size: 11px;
  color: #adb5bd;
}

.sim-link.is-missing {
  opacity: 0.3;
}

.sim-link.is-active {
  color: #0af7eb;
}

.sim-link-label {
  flex: 1;
}

.sim-link-label:first-child {
  text-align: right;
}

.sim-line {
  position: relative;
  width: 2px;
  height: 30px;
  background: var(--mantine-color-dark-4);
}

.sim-link.is-active .sim-line {
  background: #0af7eb;
  box-shadow: 0 0 8px #0af7eb;
}

.sim-wide {
  display: none;
}

.sim-track {
  position: absolute;
  inset: 0;
  animation: sim-move-y 1.4s ease-in-out infinite;
}

.sim-track.is-back {
  animation-direction: reverse;
}

.sim-packet {
  position: absolute;
  left: -5px;
  top: -6px;
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 12px 3px #0af7eb;
}

@keyframes sim-move-x {
  to {
    transform: translateX(100%);
  }
}

@keyframes sim-move-y {
  to {
    transform: translateY(100%);
  }
}

@media (min-width: 48em) {
  .sim-flow {
    flex-direction: row;
    align-items: stretch;
  }

  .sim-flow > .sim-layer {
    flex: 1;
  }

  .sim-link {
    flex-direction: column;
    gap: 8px;
    width: 104px;
    flex-shrink: 0;
  }

  .sim-link-label,
  .sim-link-label:first-child {
    flex: none;
    text-align: center;
  }

  .sim-line {
    width: 100%;
    height: 2px;
  }

  .sim-track {
    animation-name: sim-move-x;
  }

  .sim-packet {
    left: -6px;
    top: -5px;
  }

  .sim-wide {
    display: inline;
  }

  .sim-narrow {
    display: none;
  }
}

.sim-hints summary {
  cursor: pointer;
  font-size: 13px;
  color: #2afaef;
}

/* demo app and event log: two large panels side by side, the same height */
.sim-live {
  --sim-live-height: 560px;
}

.sim-live .sim-panel {
  height: 100%;
}

/* demo app: a browser window or a phone around the same app */
.sim-device {
  height: var(--sim-live-height);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  margin-top: 12px;
  overflow: hidden;
  background: #000;
  border: 1px solid var(--mantine-color-dark-4);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(10, 247, 235, 0.12);
}

.sim-device.is-phone {
  width: 100%;
  max-width: 300px;
  margin-inline: auto;
  border: 8px solid #26262b;
  border-radius: 36px;
}

.sim-device.is-tablet {
  width: 100%;
  max-width: 440px;
  margin-inline: auto;
  border: 14px solid #26262b;
  border-radius: 28px;
}

.sim-camera {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #5c5f66;
}

.sim-titlebar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  background: #1a1a1f;
}

.sim-dot {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  border-radius: 999px;
  background: #ff5f57;
}

.sim-dot:nth-child(2) {
  background: #febc2e;
}

.sim-dot:nth-child(3) {
  background: #28c840;
}

.sim-address {
  flex: 1;
  min-width: 0;
  margin-left: 6px;
  padding: 2px 10px;
  overflow: hidden;
  border-radius: 999px;
  background: #000;
  font-size: 11px;
  white-space: nowrap;
  color: #868e96;
}

.sim-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 16px 2px;
  font-size: 11px;
  font-weight: 600;
  color: #dee2e6;
}

.sim-notch {
  width: 70px;
  height: 18px;
  border-radius: 999px;
  background: #26262b;
}

.sim-battery {
  width: 18px;
  height: 9px;
  border-radius: 2px;
  background: #dee2e6;
}

.sim-homebar {
  width: 80px;
  height: 4px;
  margin: 6px auto;
  flex-shrink: 0;
  border-radius: 999px;
  background: #5c5f66;
}

.sim-screen {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

.sim-app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--mantine-color-dark-6);
}

.sim-app-list {
  flex: 1;
  min-height: 0;
  padding: 8px 10px;
  overflow-y: auto;
}

.sim-app-list ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.sim-app-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 6px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--mantine-color-dark-8);
  font-size: 16px;
  color: #e9ecef;
  overflow-wrap: anywhere;
  animation: sim-fade 350ms ease both;
}

.sim-app-list li svg {
  flex-shrink: 0;
  color: #2afaef;
}

/* loading, shown only while a task is on its way */
.sim-loading-bar {
  height: 2px;
  flex-shrink: 0;
  overflow: hidden;
  background: rgba(10, 247, 235, 0.15);
}

.sim-loading-bar::after {
  content: '';
  display: block;
  width: 40%;
  height: 100%;
  background: #0af7eb;
  animation: sim-slide 1.1s ease-in-out infinite;
}

.sim-pending {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: 1px dashed rgba(10, 247, 235, 0.4);
  border-radius: 10px;
  font-size: 16px;
  color: #868e96;
  overflow-wrap: anywhere;
}

.sim-skeleton {
  display: block;
  width: 140px;
  height: 10px;
  margin: 4px 0 6px;
  border-radius: 999px;
  background: var(--mantine-color-dark-5);
  animation: sim-pulse 1s ease-in-out infinite alternate;
}

/* a paused simulation holds still */
.sim-screen.is-paused *,
.sim-screen.is-paused *::before,
.sim-screen.is-paused *::after {
  animation-play-state: paused !important;
}

@keyframes sim-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}

@keyframes sim-pulse {
  to {
    opacity: 0.4;
  }
}

.sim-app-form {
  order: 0;
  padding: 10px;
}

.sim-app-row {
  display: flex;
  gap: 8px;
}

.sim-app-row > :first-child {
  flex: 1;
  min-width: 0;
}

/* a desktop app takes new items above the list; a phone keeps the input near the thumb */
.sim-device.is-desktop .sim-app-form {
  order: 1;
  padding-bottom: 0;
}

.sim-device.is-desktop .sim-app-list {
  order: 2;
}

/* event log */
.sim-log {
  height: var(--sim-live-height, 560px);
  overflow-y: auto;
  margin-top: 12px;
}

/* stacked on small screens, so shorter */
@media (max-width: 47.99em) {
  .sim-live {
    --sim-live-height: 440px;
  }
}

.sim-log ol {
  list-style: none;
  margin: 0;
  padding: 0;
}

.sim-log li {
  padding: 6px 10px;
  border-left: 2px solid var(--mantine-color-dark-4);
}

.sim-log li.is-current {
  border-left-color: #0af7eb;
  background: rgba(10, 247, 235, 0.07);
}

.sim-log pre {
  margin: 4px 0 0;
  font-size: 13px;
  color: #2afaef;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

/* lifecycle */
.sim-stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
  list-style: none;
  margin: 14px 0;
  padding: 0;
}

.sim-stages li {
  border-top: 3px solid var(--mantine-color-dark-4);
  transition: border-color 250ms ease;
}

.sim-stages li.is-reached {
  border-top-color: #0af7eb;
}

.sim-stage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  padding: 8px 4px;
  font-size: 13px;
  color: #adb5bd;
}

.sim-stage[aria-current='step'] {
  color: #f8f9fa;
  font-weight: 600;
}

.sim-stage-number {
  font-family: 'JetBrains Mono', monospace;
  color: #2afaef;
}

.sim-stage-detail {
  animation: sim-fade 350ms ease both;
}

@keyframes sim-fade {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
````

### `src/data/simulator/challenges.js`

````js
// A challenge is met when `test` passes and the architecture has no errors.
export const fullStackChallenge = {
  id: 'full-stack',
  title: 'Build a Full-Stack Application',
  goal: 'Start from an empty canvas and connect a frontend, a backend and a database.',
  test: (has, any) => any('language') && any('database') && (any('framework') || (has('html') && has('javascript'))),
}

export const randomChallenges = [
  {
    id: 'js-document',
    title: 'JavaScript all the way',
    goal: 'A UI framework, a Node.js framework and a document database.',
    test: (has, any) => any('framework') && has('node') && any('backendFramework') && has('mongodb'),
  },
  {
    id: 'python-sql',
    title: 'Python and SQL',
    goal: 'A Python API that stores data in a SQL database.',
    test: (has) => has('fastapi') && has('python') && has('postgresql'),
  },
  {
    id: 'no-framework',
    title: 'Back to basics',
    goal: 'A working app with no UI framework.',
    test: (has, any) => !any('framework') && has('html') && has('javascript'),
  },
  {
    id: 'well-tested',
    title: 'Trust but verify',
    goal: 'A working app that tests both its screens and its API.',
    test: (has) => has('postman') && has('playwright'),
  },
  {
    id: 'ship-it',
    title: 'Ship it automatically',
    goal: 'A working app that is versioned, packaged and released automatically.',
    test: (has) => has('git') && has('githubactions') && has('docker'),
  },
]

export const badges = [
  { id: 'first-request', name: 'First request', how: 'Complete a successful run', test: (facts) => facts.ran },
  { id: 'gatekeeper', name: 'Gatekeeper', how: 'See the backend reject an empty task', test: (facts) => facts.rejected },
  { id: 'architect', name: 'Architect', how: 'Finish the full-stack challenge', test: (facts) => facts.completed.includes('full-stack') },
  { id: 'challenger', name: 'Challenger', how: 'Finish a random challenge', test: (facts) => facts.completed.some((id) => id !== 'full-stack') },
  { id: 'quality', name: 'Quality first', how: 'Run with both testing tools', test: (facts) => facts.tested },
  { id: 'shipper', name: 'Shipper', how: 'Run with Git, GitHub Actions and Docker', test: (facts) => facts.shipped },
  { id: 'curious', name: 'Curious mind', how: 'Read about three components', test: (facts) => facts.opened.length >= 3 },
]
````

### `src/data/simulator/lifecycle.js`

````js
export const stages = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    what: 'Build the screens people see and touch.',
    adds: 'Users get a way to type, click and read results.',
    tools: ['html', 'css', 'javascript', 'react', 'angular', 'vue'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    what: 'Write the server that applies the rules.',
    adds: 'Requests are checked and handled in one trusted place.',
    tools: ['python', 'fastapi', 'node', 'express', 'nestjs', 'java'],
  },
  {
    id: 'database',
    title: 'Database Design',
    what: 'Decide what is stored and how it relates.',
    adds: 'Information survives and can be found again.',
    tools: ['postgresql', 'mongodb'],
  },
  {
    id: 'integration',
    title: 'API Integration',
    what: 'Connect the screens to the server with agreed requests and replies.',
    adds: 'The separate parts start working as one application.',
    tools: ['javascript', 'fastapi', 'express', 'nestjs', 'postman'],
  },
  {
    id: 'testing',
    title: 'Testing and Quality Assurance',
    what: 'Check the API and the screens, automatically where possible.',
    adds: 'Problems are caught before users meet them.',
    tools: ['postman', 'playwright'],
  },
  {
    id: 'containers',
    title: 'Containerization',
    what: 'Package the app with everything it needs to run.',
    adds: 'It behaves the same on a laptop and on a server.',
    tools: ['docker'],
  },
  {
    id: 'cicd',
    title: 'CI/CD',
    what: 'Build and test every change automatically.',
    adds: 'Releases become frequent, boring and safe.',
    tools: ['git', 'githubactions'],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    what: 'Put the application on a server people can reach.',
    adds: 'The software is finally useful to someone.',
    tools: ['docker', 'githubactions'],
  },
]
````

### `src/data/simulator/recipes.js`

````js
// Suggested architectures. `origin` says honestly whether the combination has been used at work.
export const recipes = [
  {
    id: 'react-fastapi',
    name: 'React + FastAPI',
    origin: 'Used at work (Mykmo and EruditionTX)',
    technologies: ['react', 'python', 'fastapi', 'postgresql', 'postman', 'playwright', 'docker', 'git', 'githubactions'],
  },
  {
    id: 'angular-nestjs',
    name: 'Angular + NestJS',
    origin: 'Angular, NestJS and Node.js used at work (Strongwill). PostgreSQL chosen for this demo.',
    technologies: ['angular', 'scss', 'node', 'nestjs', 'postgresql', 'git'],
  },
  {
    id: 'vue-express',
    name: 'Vue + Express',
    origin: 'Example stack',
    technologies: ['vue', 'tailwind', 'node', 'express', 'mongodb', 'postman', 'git'],
  },
]
````

### `src/data/simulator/rules.js`

````js
// Compatibility rules. `when` receives has(id) and any(slot). Errors stop the simulation; hints do not.
const needsNode = (id, name) => ({
  id: `${id}-needs-node`,
  kind: 'error',
  when: (has) => has(id) && !has('node'),
  message: `${name} runs on Node.js, so it cannot work without it. Python and Java cannot run it.`,
  fix: { label: 'Switch to Node.js', add: ['node'] },
})

export const rules = [
  {
    id: 'no-frontend',
    kind: 'error',
    when: (has, any) => !any('framework') && !(has('html') && has('javascript')),
    message: 'There is nothing for a user to see or click. Pick a UI framework, or HTML with JavaScript.',
    fix: { label: 'Add React', add: ['react'] },
  },
  {
    id: 'no-backend',
    kind: 'error',
    when: (_, any) => !any('language'),
    message: 'Nothing can receive requests. The backend needs a language: Python, Node.js or Java.',
    fix: { label: 'Add Python', add: ['python'] },
  },
  {
    id: 'fastapi-needs-python',
    kind: 'error',
    when: (has) => has('fastapi') && !has('python'),
    message: 'FastAPI is a Python framework, so it cannot work without Python. Node.js and Java cannot run it.',
    fix: { label: 'Switch to Python', add: ['python'] },
  },
  needsNode('express', 'Express.js'),
  needsNode('nestjs', 'NestJS'),
  {
    id: 'no-database',
    kind: 'error',
    when: (_, any) => !any('database'),
    message: 'There is no database, so every task would vanish when the page is refreshed.',
    fix: { label: 'Add PostgreSQL', add: ['postgresql'] },
  },
  {
    id: 'actions-needs-git',
    kind: 'error',
    when: (has) => has('githubactions') && !has('git'),
    message: 'GitHub Actions starts when Git changes are pushed, so it needs Git.',
    fix: { label: 'Add Git', add: ['git'] },
  },
  {
    id: 'python-without-framework',
    kind: 'hint',
    when: (has, any) => has('python') && !any('backendFramework'),
    message: 'Python alone works, but a framework saves a lot of work.',
    fix: { label: 'Add FastAPI', add: ['fastapi'] },
  },
  {
    id: 'node-without-framework',
    kind: 'hint',
    when: (has, any) => has('node') && !any('backendFramework'),
    message: 'Node.js alone works, but a framework saves a lot of work.',
    fix: { label: 'Add Express.js', add: ['express'] },
  },
  {
    id: 'java-framework',
    kind: 'hint',
    when: (has) => has('java'),
    message: 'This inventory has no Java framework, so the demo shows a plain Java server.',
  },
  {
    id: 'two-styling',
    kind: 'hint',
    when: (has) => has('scss') && has('tailwind'),
    message: 'SCSS and Tailwind CSS can live together, but teams usually pick one.',
  },
  {
    id: 'no-postman',
    kind: 'hint',
    when: (has) => !has('postman'),
    message: 'No API tests: server mistakes would be found late.',
    fix: { label: 'Add Postman', add: ['postman'] },
  },
  {
    id: 'no-playwright',
    kind: 'hint',
    when: (has) => !has('playwright'),
    message: 'No browser tests: someone must click through the app after every change.',
    fix: { label: 'Add Playwright', add: ['playwright'] },
  },
  {
    id: 'no-docker',
    kind: 'hint',
    when: (has) => !has('docker'),
    message: 'Without Docker the app may behave differently on the server than on your computer.',
    fix: { label: 'Add Docker', add: ['docker'] },
  },
  {
    id: 'no-ci',
    kind: 'hint',
    when: (has) => !has('githubactions'),
    message: 'Without automation, building and releasing are manual steps.',
    fix: { label: 'Add Git and GitHub Actions', add: ['git', 'githubactions'] },
  },
]
````

### `src/data/simulator/scenario.js`

````js
// The Task Manager scenario. Each step happens at a node (layer) or travels along a connection.
// `names` holds the selected technology names; `title` is the trimmed task title.
const quoted = (value) => JSON.stringify(value)

export const validators = {
  fastapi: 'checks the request against a Pydantic model',
  nestjs: 'runs its validation pipe on the request',
  express: 'checks the request body in the route handler',
  default: 'checks the request body in code',
}

export const queries = {
  postgresql: {
    name: 'SQL query',
    insert: (title) => `INSERT INTO tasks (title, done)\nVALUES (${`'${title.replaceAll("'", "''")}'`}, false)\nRETURNING id, title, done;`,
    stores: 'adds a new row to the tasks table',
  },
  mongodb: {
    name: 'database command',
    insert: (title) => `db.tasks.insertOne({\n  title: ${quoted(title)},\n  done: false\n})`,
    stores: 'saves a new document in the tasks collection',
  },
}

const enter = {
  id: 'enter',
  at: { node: 'frontend' },
  label: 'Enter task',
  text: ({ names, title }) =>
    title ? `You typed ${quoted(title)}. ${names.frontend} picks it up from the form.` : `You pressed Add with an empty box. ${names.frontend} passes it on so you can see the server check it.`,
  snippet: ({ title }) => `title = ${quoted(title)}`,
}

const post = {
  id: 'post',
  at: { edge: 'frontend-backend', direction: 'forward' },
  label: 'HTTP POST',
  text: ({ names }) => `${names.frontend} sends the task to ${names.backend} as an HTTP request, like posting a form to an office.`,
  snippet: ({ title }) => `POST /tasks\n{ "title": ${quoted(title)} }`,
}

export const successSteps = [
  enter,
  post,
  {
    id: 'validate',
    at: { node: 'backend' },
    label: 'Validate',
    text: ({ names, validator }) => `${names.backend} ${validator}: the title is there and not too long.`,
    snippet: () => 'title: required, 1 to 60 characters  ✓',
  },
  {
    id: 'query',
    at: { edge: 'backend-database', direction: 'forward' },
    label: 'Database query',
    text: ({ names, query }) => `${names.backend} asks ${names.database} to save it with a ${query.name}.`,
    snippet: ({ title, query }) => query.insert(title),
  },
  {
    id: 'store',
    at: { node: 'database' },
    label: 'Store',
    text: ({ names, query }) => `${names.database} ${query.stores}. It will still be there tomorrow.`,
    snippet: ({ taskId, title }) => `saved: id ${taskId}, ${quoted(title)}`,
  },
  {
    id: 'result',
    at: { edge: 'backend-database', direction: 'back' },
    label: 'Query result',
    text: ({ names }) => `${names.database} hands the saved task, now with an id, back to ${names.backend}.`,
    snippet: ({ taskId, title }) => `{ id: ${taskId}, title: ${quoted(title)}, done: false }`,
  },
  {
    id: 'response',
    at: { edge: 'frontend-backend', direction: 'back' },
    label: 'JSON response',
    text: ({ names }) => `${names.backend} replies to ${names.frontend}: created.`,
    snippet: ({ taskId, title }) => `201 Created\n{ "id": ${taskId}, "title": ${quoted(title)}, "done": false }`,
  },
  {
    id: 'update',
    at: { node: 'frontend' },
    label: 'Update screen',
    text: ({ names }) => `${names.frontend} adds the task to the list. No page reload needed.`,
    snippet: ({ title }) => `list + ${quoted(title)}`,
  },
]

export const rejectedSteps = [
  enter,
  post,
  {
    id: 'validate',
    at: { node: 'backend' },
    label: 'Validate',
    text: ({ names, validator }) => `${names.backend} ${validator} and refuses it: a task needs a title. The database is never asked.`,
    snippet: () => 'title: required  ✗',
  },
  {
    id: 'response',
    at: { edge: 'frontend-backend', direction: 'back' },
    label: 'Error response',
    text: ({ names }) => `${names.backend} replies with an error that explains what is wrong.`,
    snippet: () => '400 Bad Request\n{ "error": "title is required" }',
  },
  {
    id: 'update',
    at: { node: 'frontend' },
    label: 'Show error',
    text: ({ names }) => `${names.frontend} shows the message. Nothing was saved. Real apps also check in the browser.`,
    snippet: () => 'message: "title is required"',
  },
]
````

### `src/data/simulator/technologies.js`

````js
// The technology catalogue. Add an entry here and it appears in the inventory.
// slot decides how many can be picked (see singleSlots); layer decides where it sits on the canvas.

export const categories = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'devops', label: 'DevOps and Testing' },
]

export const layers = [
  { id: 'frontend', label: 'Client / Frontend' },
  { id: 'backend', label: 'API / Backend' },
  { id: 'database', label: 'Database' },
  { id: 'testing', label: 'Testing' },
  { id: 'deployment', label: 'Deployment / Infrastructure' },
]

// Slots that hold one technology at a time, with the reason shown when a pick replaces another.
export const singleSlots = {
  framework: 'one UI framework per application',
  language: 'one backend language per application in this demo',
  backendFramework: 'one backend framework per application',
  database: 'one main database per application in this demo',
}

const icon = (file) => `/img/tech_stacks/${file}`

const tech = (id, name, category, layer, slot, file, details) => ({ id, name, category, layer, slot, icon: icon(file), ...details })

export const technologies = [
  tech('html', 'HTML', 'frontend', 'frontend', 'foundation', 'html.png', {
    summary: 'The language that describes what is on a page.',
    responsibility: 'Structure: headings, forms, buttons and lists.',
    why: 'A browser needs it to know what to show.',
    without: 'There is no page at all.',
    integrates: ['css', 'javascript'],
    alternatives: [],
  }),
  tech('css', 'CSS', 'frontend', 'frontend', 'foundation', 'css.png', {
    summary: 'The language that describes how a page looks.',
    responsibility: 'Colors, spacing, layout and screen sizes.',
    why: 'It makes the app readable and pleasant to use.',
    without: 'The app works but looks like a plain document.',
    integrates: ['html', 'scss', 'tailwind'],
    alternatives: ['scss', 'tailwind'],
  }),
  tech('javascript', 'JavaScript', 'frontend', 'frontend', 'foundation', 'javascript.png', {
    summary: 'The programming language that runs in the browser.',
    responsibility: 'Reacts to clicks and talks to the server.',
    why: 'Without code, a page cannot do anything on its own.',
    without: 'Buttons do not respond and nothing updates live.',
    integrates: ['html', 'react', 'vue', 'node'],
    alternatives: [],
  }),
  tech('scss', 'SCSS', 'frontend', 'frontend', 'styling', 'scss.png', {
    summary: 'CSS with variables and reusable blocks.',
    responsibility: 'Keeps styling organized as the app grows.',
    why: 'It avoids repeating the same style rules.',
    without: 'Plain CSS still works, with more repetition.',
    integrates: ['css', 'angular', 'react'],
    alternatives: ['css', 'tailwind'],
  }),
  tech('react', 'React', 'frontend', 'frontend', 'framework', 'reactjs.png', {
    summary: 'A library for building screens from reusable pieces.',
    responsibility: 'Draws the interface and updates it when data changes.',
    why: 'It keeps complex screens in step with their data.',
    without: 'Every update has to be written by hand.',
    integrates: ['javascript', 'tailwind', 'fastapi', 'express', 'playwright'],
    alternatives: ['angular', 'vue'],
  }),
  tech('angular', 'Angular', 'frontend', 'frontend', 'framework', 'angular.png', {
    summary: 'A full framework for larger web applications.',
    responsibility: 'Screens, navigation, forms and server calls.',
    why: 'It gives teams one agreed way to organize an app.',
    without: 'You choose and connect those tools yourself.',
    integrates: ['scss', 'nestjs', 'playwright'],
    alternatives: ['react', 'vue'],
  }),
  tech('vue', 'Vue.js', 'frontend', 'frontend', 'framework', 'vuejs.png', {
    summary: 'An approachable framework for interactive screens.',
    responsibility: 'Draws the interface and updates it when data changes.',
    why: 'It adds live behaviour with little ceremony.',
    without: 'Every update has to be written by hand.',
    integrates: ['javascript', 'tailwind', 'express', 'fastapi'],
    alternatives: ['react', 'angular'],
  }),
  tech('tailwind', 'Tailwind CSS', 'frontend', 'frontend', 'styling', 'tailwind.png', {
    summary: 'Ready-made small style classes.',
    responsibility: 'Styles screens quickly and consistently.',
    why: 'It speeds up building a consistent design.',
    without: 'You write the CSS rules yourself.',
    integrates: ['css', 'react', 'vue'],
    alternatives: ['css', 'scss'],
  }),

  tech('python', 'Python', 'backend', 'backend', 'language', 'python.png', {
    summary: 'A readable general-purpose programming language.',
    responsibility: 'The language the server logic is written in.',
    why: 'Something on the server has to apply the rules.',
    without: 'There is no program to receive requests.',
    integrates: ['fastapi', 'postgresql', 'mongodb', 'playwright'],
    alternatives: ['node', 'java'],
  }),
  tech('fastapi', 'FastAPI', 'backend', 'backend', 'backendFramework', 'fastapi.svg', {
    summary: 'A Python framework for building APIs.',
    responsibility: 'Receives requests, checks the data and replies.',
    why: 'It handles checking and documentation for you.',
    without: 'You write request handling and validation by hand.',
    integrates: ['python', 'postgresql', 'react', 'docker', 'postman'],
    alternatives: ['express', 'nestjs'],
  }),
  tech('node', 'Node.js', 'backend', 'backend', 'language', 'nodejs.png', {
    summary: 'Runs JavaScript on a server.',
    responsibility: 'The engine the server logic runs on.',
    why: 'It lets one language serve browser and server.',
    without: 'Express and NestJS have nothing to run on.',
    integrates: ['express', 'nestjs', 'mongodb', 'postgresql'],
    alternatives: ['python', 'java'],
  }),
  tech('express', 'Express.js', 'backend', 'backend', 'backendFramework', 'express.svg', {
    summary: 'A small, flexible Node.js web framework.',
    responsibility: 'Routes each request to the code that handles it.',
    why: 'It turns Node.js into an API with little code.',
    without: 'You handle raw web requests yourself.',
    integrates: ['node', 'mongodb', 'react', 'vue', 'postman'],
    alternatives: ['nestjs', 'fastapi'],
  }),
  tech('nestjs', 'NestJS', 'backend', 'backend', 'backendFramework', 'nestjs.png', {
    summary: 'A structured Node.js framework.',
    responsibility: 'Organizes the API into clear modules with validation.',
    why: 'It keeps larger servers maintainable.',
    without: 'You design that structure yourself.',
    integrates: ['node', 'angular', 'postgresql', 'postman'],
    alternatives: ['express', 'fastapi'],
  }),
  tech('java', 'Java', 'backend', 'backend', 'language', 'java.png', {
    summary: 'A mature, strongly typed programming language.',
    responsibility: 'The language the server logic is written in.',
    why: 'It is widely used for large, long-lived systems.',
    without: 'Another language must run the server.',
    integrates: ['postgresql', 'mongodb', 'docker', 'postman'],
    alternatives: ['python', 'node'],
  }),

  tech('postgresql', 'PostgreSQL', 'database', 'database', 'database', 'postgresql.png', {
    summary: 'A database that stores data in related tables.',
    responsibility: 'Keeps records safe and answers SQL queries.',
    why: 'Data must survive after the page is closed.',
    without: 'Every task disappears on refresh or restart.',
    integrates: ['fastapi', 'nestjs', 'express', 'docker'],
    alternatives: ['mongodb'],
  }),
  tech('mongodb', 'MongoDB', 'database', 'database', 'database', 'mongodb.png', {
    summary: 'A database that stores flexible documents.',
    responsibility: 'Keeps records safe and answers queries.',
    why: 'Data must survive after the page is closed.',
    without: 'Every task disappears on refresh or restart.',
    integrates: ['express', 'nestjs', 'fastapi', 'docker'],
    alternatives: ['postgresql'],
  }),

  tech('docker', 'Docker', 'devops', 'deployment', 'devops', 'docker.png', {
    summary: 'Packages an app with everything it needs.',
    responsibility: 'Makes the app run the same on every machine.',
    why: 'It removes "it works on my computer" problems.',
    without: 'Each server must be set up by hand.',
    integrates: ['githubactions', 'fastapi', 'node', 'postgresql'],
    alternatives: [],
  }),
  tech('git', 'Git', 'devops', 'deployment', 'devops', 'git.png', {
    summary: 'Records every change made to the code.',
    responsibility: 'History, teamwork and the ability to undo.',
    why: 'Several changes can be made safely.',
    without: 'Work gets overwritten and cannot be traced.',
    integrates: ['githubactions'],
    alternatives: [],
  }),
  tech('githubactions', 'GitHub Actions', 'devops', 'deployment', 'devops', 'github.png', {
    summary: 'Runs tasks automatically when code changes.',
    responsibility: 'Builds, tests and releases the app.',
    why: 'It catches problems before users do.',
    without: 'Testing and releasing are manual steps.',
    integrates: ['git', 'docker', 'playwright', 'postman'],
    alternatives: [],
  }),
  tech('postman', 'Postman', 'devops', 'testing', 'testing', 'postman.png', {
    summary: 'A tool for sending test requests to an API.',
    responsibility: 'Checks that the server answers correctly.',
    why: 'API mistakes are found without clicking through screens.',
    without: 'API problems surface later, in the interface.',
    integrates: ['fastapi', 'express', 'nestjs', 'githubactions'],
    alternatives: ['playwright'],
  }),
  tech('playwright', 'Playwright', 'devops', 'testing', 'testing', 'playwright.svg', {
    summary: 'Automates a real browser to test an app.',
    responsibility: 'Clicks through the screens like a user.',
    why: 'It proves the whole journey still works.',
    without: 'Someone has to retest by hand after each change.',
    integrates: ['react', 'angular', 'vue', 'githubactions'],
    alternatives: ['postman'],
  }),
]

export const byId = Object.fromEntries(technologies.map((item) => [item.id, item]))

export function groupByCategory(list = technologies) {
  return categories.map((category) => ({ ...category, items: list.filter((item) => item.category === category.id) }))
}
````

### `src/simulator/engine.js`

````js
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
````

### `src/simulator/game.js`

````js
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
````

### `src/simulator/validate.js`

````js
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
````
