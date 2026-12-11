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
