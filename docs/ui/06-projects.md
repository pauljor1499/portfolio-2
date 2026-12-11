# 6. Projects ("My Projects")

## Elements

| Element | Look |
| --- | --- |
| Filters | All, Web Dev, UI/UX, Mobile Dev, Wordpress, DevOps, QA Automation. Centred chips in mono, 10px apart, 50px below; selected is solid cyan |
| Grid | 1 / 2 (768px) / 3 (1200px) columns, 20px gap |
| Card | dark.8, dark.4 border, 16px padding, image flush to the top edges |
| Image | 220px tall, cover, 20% grayscale; hover zooms to 108% in full color (350ms) |
| Text | Title (weight 600), then tag in 14px cyan mono |
| Concept badge | Small cyan outline badge under the title of projects not built yet; those are left out of the tech dialogs |

## Checklist

- [ ] Twenty-six cards under All, thirteen of them badged Concept; every filter shows at least three; each filter narrows the list
- [ ] Newly filtered cards still fade in

## Source (use exactly as written)

### `src/components/Portfolio.jsx`

````jsx
import { useState, useMemo } from 'react'
import { Box, Container, Chip, Group, SimpleGrid, Card, Text, Badge } from '@mantine/core'
import SectionTitle from './SectionTitle'
import { filters, projects } from '../data/portfolioData'

export default function Portfolio() {
  const [active, setActive] = useState('all')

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
            <Card key={project.title + i} padding="md" radius="md" withBorder bg="dark.8" className="hover-card reveal" style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${(i % 3) * 90}ms` }}>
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
      </Container>
    </Box>
  )
}
````
