# 7. Contact and resume

## Contact ("Reach me at")

Two columns from 768px, 20px gap. Four centred cards with 20px padding: Address, Email, Call, GitHub. Each has a 48px round light-cyan icon with a glow, a title (weight 600) and a 14px value. Only GitHub is a link.

## Resume file ("My Resume")

Title with 20px below it, then one centred solid cyan button with black bold text, glow and download icon. It saves `Paul_Jor_Resume.pdf`.

## Checklist

- [ ] GitHub link opens in a new tab
- [ ] Button downloads the PDF

## Source (use exactly as written)

### `src/components/Contact.jsx`

````jsx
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
    <Box id="contact" py={100} style={{ background: '#000' }}>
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
````

### `src/components/ResumeFile.jsx`

````jsx
import { Box, Container, Button, Center } from '@mantine/core'
import { IconDownload } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import { profile } from '../data/portfolioData'

export default function ResumeFile() {
  return (
    <Box id="resume_file" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="File" title="My Resume" mb="lg" />

        <Center>
          <Button
            component="a"
            href={profile.resumeFile}
            download="Paul_Jor_Resume.pdf"
            radius="sm"
            size="md"
            rightSection={<IconDownload size={18} />}
            color="cyan"
            variant="filled"
            styles={{
              root: {
                color: '#000',
                fontWeight: 700,
                boxShadow: '0 0 24px rgba(10, 247, 235, 0.45)',
              },
            }}
          >
            Download Resume
          </Button>
        </Center>
      </Container>
    </Box>
  )
}
````
