import { Box, Container, Title, Text, Group, Button, Avatar, Badge } from '@mantine/core'
import { IconDownload, IconArrowDown, IconTerminal2 } from '@tabler/icons-react'
import { profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <Box
      id="home"
      pos="relative"
      className="grid-bg"
      style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        background:
          'radial-gradient(circle at 15% 20%, rgba(10, 247, 235, 0.16), transparent 42%), radial-gradient(circle at 85% 5%, rgba(10, 247, 235, 0.08), transparent 45%), #000',
        overflow: 'hidden',
      }}
    >
      <Container size="lg" py={80} style={{ position: 'relative', zIndex: 1 }}>
        <Group justify="space-between" align="center" gap={60} wrap="wrap-reverse">
          <Box style={{ flex: '1 1 480px', maxWidth: 640 }}>
            <Badge
              variant="outline"
              color="cyan"
              radius="sm"
              size="lg"
              className="mono"
              leftSection={<IconTerminal2 size={14} />}
              mb="md"
              style={{ borderColor: 'rgba(10,247,235,0.4)', letterSpacing: 1 }}
            >
              welcome_to_my_portfolio.sh
            </Badge>

            <Title order={1} fz={{ base: 34, sm: 50 }} lh={1.15} c="gray.0">
              Hi, I'm <span className="gradient-text">{profile.name}</span>
              <span className="terminal-cursor">&nbsp;</span>
            </Title>
            <Text fz={{ base: 'lg', sm: 'xl' }} c="gray.3" mt="md" fw={500}>
              {profile.title}
            </Text>
            <Text c="cyan.4" mt="md" fz="sm" className="mono" style={{ textAlign: 'left' }}>
              $ stack --list {profile.tagline.replace(/ \| /g, ' ')}
            </Text>

            <Group mt={40} gap="md">
              <Button
                component="a"
                href={profile.resumeFile}
                download
                size="md"
                radius="sm"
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
              <Button
                component="a"
                href="#about"
                size="md"
                radius="sm"
                variant="outline"
                color="cyan.4"
                rightSection={<IconArrowDown size={18} />}
              >
                Learn More
              </Button>
            </Group>
          </Box>

          <Box className="glow-ring">
            <Avatar
              src={profile.photo}
              alt={profile.name}
              size={260}
              radius={999}
              style={{
                border: '3px solid #000',
                outline: '2px solid rgba(10, 247, 235, 0.6)',
                boxShadow: '0 0 60px rgba(10, 247, 235, 0.35)',
              }}
            />
          </Box>
        </Group>
      </Container>
    </Box>
  )
}
