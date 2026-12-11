# 4. Section titles and About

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

## Motion

Photo column slides in from the left, details from the right. Info cards stagger by 80ms, tech cards by 60ms across each row of six. Cards lift 6px with a cyan border on hover.

## Checklist

- [ ] Six info cards, GitHub opens in a new tab
- [ ] Thirty tech cards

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
import { Box, Container, SimpleGrid, Card, Text, Group, Stack, Title, Divider, Anchor } from '@mantine/core'
import { IconPhone, IconMapPin, IconBriefcase, IconSchool, IconMail, IconBrandGithub } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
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
  return (
    <Box id="about" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="About" title="Get to know me" />

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing={40}>
          <Stack align="center" gap="md" className="reveal reveal-left">
            <div className="photo-frame">
              <img src={profile.photo} alt={profile.name} />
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
                padding="md"
                radius="md"
                withBorder
                bg="dark.8"
                className="hover-card reveal"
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
        </Box>
      </Container>
    </Box>
  )
}
````
