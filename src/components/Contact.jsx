import { Box, Container, SimpleGrid, Card, Text, ThemeIcon, Stack, Anchor } from '@mantine/core'
import { IconMapPin, IconMail, IconPhone, IconBrandGithub } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import { contact } from '../data/portfolioData'

const iconMap = {
  map: IconMapPin,
  mail: IconMail,
  phone: IconPhone,
  github: IconBrandGithub,
}

export default function Contact() {
  return (
    <Box id="contact" py={100} style={{ background: '#000', borderTop: '1px solid rgba(10,247,235,0.08)' }}>
      <Container size="lg">
        <SectionTitle eyebrow="Contact" title="Reach me at" />

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
          {contact.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <Card key={item.title} padding="lg" radius="md" withBorder bg="dark.8" className="hover-card reveal" style={{ borderColor: 'var(--mantine-color-dark-4)' }}>
                <Stack align="center" ta="center" gap={6}>
                  <ThemeIcon size={48} radius={999} variant="light" color="cyan" style={{ boxShadow: '0 0 16px rgba(10,247,235,0.25)' }}>
                    <Icon size={24} />
                  </ThemeIcon>
                  <Text fw={600} c="gray.0" mt="xs">
                    {item.title}
                  </Text>
                  <Text c="gray.4" fz="sm">
                    {item.href ? (
                      <Anchor href={item.href} target="_blank" rel="noopener noreferrer" inherit c="cyan.4">
                        {item.value}
                      </Anchor>
                    ) : (
                      item.value
                    )}
                  </Text>
                </Stack>
              </Card>
            )
          })}
        </SimpleGrid>
      </Container>
    </Box>
  )
}
