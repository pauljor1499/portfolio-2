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
