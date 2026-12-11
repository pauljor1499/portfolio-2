import { useState, useMemo } from 'react'
import { Box, Container, Chip, Group, SimpleGrid, Card, Text, Badge } from '@mantine/core'
import SectionTitle from './SectionTitle'
import ProjectDialog from './ProjectDialog'
import { filters, projects } from '../data/portfolioData'

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <Box id="portfolio" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="Projects" title="My Projects" />

        <Group justify="center" mb={50}>
          <Chip.Group value={active} onChange={setActive}>
            <Group gap="xs" justify="center" className="mono">
              {filters.map((f) => (
                <Chip key={f.value} value={f.value} variant="filled" color="cyan" radius="sm">
                  {f.label}
                </Chip>
              ))}
            </Group>
          </Chip.Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {filtered.map((project, i) => (
            <Card key={project.title + i} component="button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog" padding="md" radius="md" withBorder bg="dark.8" className="hover-card reveal project-card" style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${(i % 3) * 90}ms` }}>
              <Card.Section>
                <div className="portfolio-img-wrap">
                  <img src={project.img} alt={project.title} loading="lazy" />
                </div>
              </Card.Section>
              <Text fw={600} c="gray.0" mt="md">
                {project.title}
              </Text>
              {project.concept && (
                <Badge variant="outline" color="cyan.4" size="sm" mt={4}>
                  Concept
                </Badge>
              )}
              <Text fz="sm" c="cyan.4" mt={2} className="mono">
                {project.tag}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      </Container>
    </Box>
  )
}
