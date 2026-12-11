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

        <Center mt={40} className="reveal">
          <Button component="a" href="#contact" color="cyan" c="#000" fw={700}>
            Get in touch
          </Button>
        </Center>
      </Container>
    </Box>
  )
}
