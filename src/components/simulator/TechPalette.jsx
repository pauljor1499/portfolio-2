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
