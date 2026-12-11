import { Stack, Text, Group, Badge, List, Image } from '@mantine/core'
import { NeonModal, Heading } from './dialog'
import { projectDetails } from '../data/projectDetails'

export default function ProjectDialog({ project, onClose }) {
  const details = project && projectDetails[project.title]

  return (
    <NeonModal
      opened={Boolean(project)}
      onClose={onClose}
      title={
        <Text fw={700} fz="lg" c="gray.0">
          {project?.title}
        </Text>
      }
    >
      {project && (
        <Stack gap="md">
          <Image src={project.img} alt="" h={220} fit="cover" radius="md" />

          {project.concept && (
            <Text fz="sm" c="gray.5" fs="italic">
              Concept: an idea I have not built yet.
            </Text>
          )}

          {details ? (
            <>
              <Heading>What it is</Heading>
              <Text fz="sm" c="gray.3">
                {details.about}
              </Text>
              <Heading>{project.concept ? 'How I would build it' : 'How I built it'}</Heading>
              <List type="ordered" fz="sm" c="gray.3" spacing={6}>
                {details.steps.map((step) => (
                  <List.Item key={step}>{step}</List.Item>
                ))}
              </List>
            </>
          ) : (
            <Text fz="sm" c="gray.4">
              Details coming soon.
            </Text>
          )}

          <Heading>{project.concept ? 'Planned tools' : 'Tools used'}</Heading>
          <Group gap="xs">
            {project.tag.split(' + ').map((tool) => (
              <Badge key={tool} variant="light" color="cyan" tt="none">
                {tool}
              </Badge>
            ))}
          </Group>
        </Stack>
      )}
    </NeonModal>
  )
}
