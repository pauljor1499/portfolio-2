# 4. Section titles, About and Services

## Section title (all sections)

Centred stack, 4px gaps: eyebrow `// NAME` (14px, weight 600, cyan mono, 3px letter spacing), title (h2, 32px, 26px on mobile), 60 x 3px glowing cyan bar. 50px below unless stated.

## About elements

| Element | Look |
| --- | --- |
| Section | 100px vertical padding |
| Columns | Three from 992px (photo 1, details 2), 40px gap |
| Photo | Square, max 280px, 24px corners, white-to-cyan multiply tint, cyan outline offset 14px (8px on hover), soft cyan shadow |
| Under photo | Role (h3) and italic cyan mono tagline |
| Info cards | Two columns from 768px, 16px gap: Phone, City, Open for, Degree, Email, GitHub; 20px cyan icon, 12px uppercase label, 14px value |
| Divider and summary | 20px margin; justified gray.4 text, line height 1.7 |
| Tech Stacks | 80px above, eyebrow `Skills`, 40px below title; columns 2 / 3 (576px) / 4 (768px) / 6 (992px); 32px logos, 12px names |

## Services ("What I Can Do For You")

Follows About. Columns 1 / 2 (768px) / 3 (1200px), 20px gap. Six dark.8 cards, each with a 48px light-cyan icon, title, short description and cyan outline tool badges; they lift on hover and stagger in by 80ms. A centred solid cyan **Get in touch** button underneath goes to Contact.

## Tech dialog

Each tech card is a button. Clicking it opens a centred `lg` dialog: dark.8 background, cyan border and glow, 70% blurred overlay, logo and "How I used {name}". It shows the optional `note`, then **At work** (matching job bullets) and **In projects** (matching project tags). With none of these it says "Part of my toolkit. Details coming soon."

## Motion

Photo column slides in from the left, details from the right. Info cards stagger by 80ms, tech cards by 60ms across each row of six. Cards lift 6px with a cyan border on hover.

## Checklist

- [ ] Six info cards, GitHub opens in a new tab
- [ ] Thirty tech cards, each opening its dialog; Escape, the X or a click outside closes it

## Source (use exactly as written)

### `src/components/SectionTitle.jsx`

````jsx
import { Stack, Title, Text, Box } from '@mantine/core'

export default function SectionTitle({ eyebrow, title, mb = 50 }) {
  return (
    <Stack gap={4} align="center" mb={mb} className="reveal">
      {eyebrow && (
        <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 3 }}>
          {'// '}
          {eyebrow}
        </Text>
      )}
      <Title order={2} fz={{ base: 26, sm: 32 }} c="gray.0">
        {title}
      </Title>
      <Box
        w={60}
        h={3}
        mt={6}
        style={{ background: 'var(--mantine-color-cyan-5)', borderRadius: 999, boxShadow: '0 0 12px rgba(10, 247, 235, 0.7)' }}
      />
    </Stack>
  )
}
````

### `src/components/About.jsx`

````jsx
import { useState } from 'react'
import { Box, Container, SimpleGrid, Card, Text, Group, Stack, Title, Divider, Anchor } from '@mantine/core'
import { IconPhone, IconMapPin, IconBriefcase, IconSchool, IconMail, IconBrandGithub } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import TechDialog from './TechDialog'
import { profile, techStacks } from '../data/portfolioData'

const infoItems = [
  { icon: IconPhone, label: 'Phone', value: profile.phone },
  { icon: IconMapPin, label: 'City', value: profile.city },
  { icon: IconBriefcase, label: 'Open for', value: profile.openFor },
  { icon: IconSchool, label: 'Degree', value: profile.degree },
  { icon: IconMail, label: 'Email', value: profile.email },
  { icon: IconBrandGithub, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
]

export default function About() {
  const [selected, setSelected] = useState(null)

  return (
    <Box id="about" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="About" title="Get to know me" />

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing={40}>
          <Stack align="center" gap="md" className="reveal reveal-left">
            <div className="photo-frame">
              <img src={profile.photo} alt={`${profile.name}, ${profile.role}`} width={640} height={640} />
            </div>
            <Title order={3} c="gray.0">
              {profile.role}
            </Title>
            <Text c="cyan.4" fs="italic" fz="sm" className="mono">
              {profile.tagline}
            </Text>
          </Stack>

          <Box style={{ gridColumn: 'span 2' }} className="about-content reveal reveal-right">
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {infoItems.map(({ icon: Icon, label, value, href }, i) => (
                <Card key={label} padding="sm" radius="md" withBorder bg="dark.8" className="hover-card reveal" style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${i * 80}ms` }}>
                  <Group gap="sm" wrap="nowrap">
                    <Icon size={20} color="var(--mantine-color-cyan-4)" style={{ flexShrink: 0 }} />
                    <div>
                      <Text fz="xs" c="gray.5" tt="uppercase" fw={600}>
                        {label}
                      </Text>
                      <Text fz="sm" c="gray.2">
                        {href ? (
                          <Anchor href={href} target="_blank" rel="noopener noreferrer" inherit c="cyan.4">
                            {value}
                          </Anchor>
                        ) : (
                          value
                        )}
                      </Text>
                    </div>
                  </Group>
                </Card>
              ))}
            </SimpleGrid>

            <Divider my="lg" color="dark.4" />

            <Text c="gray.4" style={{ textAlign: 'justify' }} lh={1.7}>
              {profile.summary}
            </Text>
          </Box>
        </SimpleGrid>

        <Box mt={80}>
          <SectionTitle eyebrow="Skills" title="Tech Stacks" mb={40} />
          <SimpleGrid cols={{ base: 2, xs: 3, sm: 4, md: 6 }} spacing="md">
            {techStacks.map((tech, i) => (
              <Card
                key={tech.name}
                component="button"
                type="button"
                onClick={() => setSelected(tech)}
                aria-haspopup="dialog"
                padding="md"
                radius="md"
                withBorder
                bg="dark.8"
                className="hover-card reveal tech-card"
                style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${(i % 6) * 60}ms` }}
              >
                <Stack align="center" gap={8}>
                  <img src={tech.icon} alt={tech.name} style={{ width: 32, height: 32, objectFit: 'contain' }} />
                  <Text fz="xs" c="gray.3" fw={500} ta="center">
                    {tech.name}
                  </Text>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
          <TechDialog tech={selected} onClose={() => setSelected(null)} />
        </Box>
      </Container>
    </Box>
  )
}
````

### `src/components/TechDialog.jsx`

````jsx
import { Group, Stack, Text, List } from '@mantine/core'
import { NeonModal, Heading } from './dialog'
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

export default function TechDialog({ tech, onClose }) {
  const { jobs, work } = tech ? findUsage(tech) : { jobs: [], work: [] }

  return (
    <NeonModal
      opened={Boolean(tech)}
      onClose={onClose}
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
    </NeonModal>
  )
}
````

### `src/components/dialog.jsx`

````jsx
import { Modal, Text } from '@mantine/core'

// The dark, cyan-edged dialog shared by the tech and project popups.
export function NeonModal(props) {
  return (
    <Modal
      centered
      size="lg"
      radius="md"
      overlayProps={{ backgroundOpacity: 0.7, blur: 6 }}
      styles={{
        content: { background: '#0d0d0f', border: '1px solid rgba(10, 247, 235, 0.4)', boxShadow: '0 0 40px rgba(10, 247, 235, 0.18)' },
        header: { background: '#0d0d0f' },
      }}
      {...props}
    />
  )
}

export function Heading({ children }) {
  return (
    <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 2 }}>
      {'// '}
      {children}
    </Text>
  )
}
````

### `src/components/Services.jsx`

````jsx
import { Badge, Box, Button, Card, Container, Group, Center, SimpleGrid, Text, ThemeIcon, Title } from '@mantine/core'
import { IconCode, IconPalette, IconRocket, IconServer, IconStack2, IconTestPipe } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import { services } from '../data/portfolioData'

const iconMap = {
  stack: IconStack2,
  code: IconCode,
  server: IconServer,
  design: IconPalette,
  test: IconTestPipe,
  rocket: IconRocket,
}

export default function Services() {
  return (
    <Box id="services" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="Services" title="What I Can Do For You" />

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <Card
                key={service.title}
                padding="lg"
                radius="md"
                withBorder
                bg="dark.8"
                className="hover-card reveal"
                style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${(i % 3) * 80}ms` }}
              >
                <ThemeIcon size={48} radius="md" variant="light" color="cyan" style={{ boxShadow: '0 0 16px rgba(10,247,235,0.25)' }}>
                  <Icon size={24} />
                </ThemeIcon>
                <Title order={3} fz="lg" c="gray.0" mt="md">
                  {service.title}
                </Title>
                <Text c="gray.4" fz="sm" mt={6} mb="md" style={{ flex: 1 }}>
                  {service.description}
                </Text>
                <Group gap={6}>
                  {service.tools.map((tool) => (
                    <Badge key={tool} variant="outline" color="cyan.4" tt="none">
                      {tool}
                    </Badge>
                  ))}
                </Group>
              </Card>
            )
          })}
        </SimpleGrid>

        <Center mt={40}>
          <Button component="a" href="#contact" color="cyan" c="#000" fw={700}>
            Get in touch
          </Button>
        </Center>
      </Container>
    </Box>
  )
}
````
