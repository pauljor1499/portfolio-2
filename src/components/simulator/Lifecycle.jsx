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
