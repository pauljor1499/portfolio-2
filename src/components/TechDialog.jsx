import { Modal, Group, Stack, Text, List } from '@mantine/core'
import { experience, projects } from '../data/portfolioData'

// Finds the job bullets and projects that mention a technology.
function findUsage({ match }) {
  if (!match) return { jobs: [], work: [] }
  return {
    jobs: experience
      .map((job) => ({ ...job, bullets: job.bullets.filter((bullet) => match.test(bullet)) }))
      .filter((job) => job.bullets.length),
    work: projects.filter((project) => !project.concept && match.test(project.tag)),
  }
}

function Heading({ children }) {
  return (
    <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 2 }}>
      {'// '}
      {children}
    </Text>
  )
}

export default function TechDialog({ tech, onClose }) {
  const { jobs, work } = tech ? findUsage(tech) : { jobs: [], work: [] }

  return (
    <Modal
      opened={Boolean(tech)}
      onClose={onClose}
      centered
      size="lg"
      radius="md"
      overlayProps={{ backgroundOpacity: 0.7, blur: 6 }}
      styles={{
        content: { background: '#0d0d0f', border: '1px solid rgba(10, 247, 235, 0.4)', boxShadow: '0 0 40px rgba(10, 247, 235, 0.18)' },
        header: { background: '#0d0d0f' },
      }}
      title={
        tech && (
          <Group gap="sm">
            <img src={tech.icon} alt="" style={{ width: 28, height: 28, objectFit: 'contain' }} />
            <Text fw={700} fz="lg" c="gray.0">
              How I used {tech.name}
            </Text>
          </Group>
        )
      }
    >
      <Stack gap="lg">
        {tech?.note && (
          <Text fz="sm" c="gray.3">
            {tech.note}
          </Text>
        )}

        {jobs.length > 0 && (
          <Stack gap="sm">
            <Heading>At work</Heading>
            {jobs.map((job) => (
              <div key={job.title + job.period}>
                <Text fw={600} c="gray.0" fz="sm">
                  {job.title}
                </Text>
                <Text c="gray.5" fz="xs" fs="italic">
                  {job.place} · {job.period}
                </Text>
                <List c="gray.4" fz="sm" size="sm" spacing={4} mt={6}>
                  {job.bullets.map((bullet) => (
                    <List.Item key={bullet}>{bullet}</List.Item>
                  ))}
                </List>
              </div>
            ))}
          </Stack>
        )}

        {work.length > 0 && (
          <Stack gap="xs">
            <Heading>In projects</Heading>
            {work.map((project) => (
              <div key={project.title}>
                <Text fw={600} c="gray.0" fz="sm">
                  {project.title}
                </Text>
                <Text c="cyan.4" fz="xs" className="mono">
                  {project.tag}
                </Text>
              </div>
            ))}
          </Stack>
        )}

        {tech && !tech.note && !jobs.length && !work.length && (
          <Text fz="sm" c="gray.4">
            Part of my toolkit. Details coming soon.
          </Text>
        )}
      </Stack>
    </Modal>
  )
}
