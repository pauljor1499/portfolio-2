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
