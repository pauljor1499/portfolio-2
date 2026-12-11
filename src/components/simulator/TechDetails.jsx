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
