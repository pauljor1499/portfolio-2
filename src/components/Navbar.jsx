import { useState, useEffect } from 'react'
import { Group, Container, Burger, Drawer, Stack, Anchor, Box } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { navLinks, profile } from '../data/portfolioData'

function NavLinks({ onClick, vertical }) {
  return (
    <Group gap={vertical ? 'md' : 'xl'} style={vertical ? { flexDirection: 'column', alignItems: 'flex-start' } : undefined}>
      {navLinks.map((link) => (
        <Anchor
          key={link.href}
          href={link.href}
          underline="never"
          fw={500}
          fz="sm"
          c="gray.3"
          className="mono nav-link"
          onClick={onClick}
          style={{ letterSpacing: 0.5 }}
        >
          {link.label}
        </Anchor>
      ))}
    </Group>
  )
}

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      style={{
        zIndex: 200,
        backdropFilter: 'blur(10px)',
        background: scrolled ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(10, 247, 235, 0.25)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 24px rgba(10, 247, 235, 0.08)' : 'none',
        transition: 'all 200ms ease',
      }}
    >
      <Container size="lg" py="sm">
        <Group justify="space-between">
          <Anchor href="#home" underline="never" fw={800} fz="lg" c="gray.0" className="mono">
            <Group gap="xs" wrap="nowrap">
              <img src="/logo.svg" alt="" width={32} height={32} />
              {profile.name}
            </Group>
          </Anchor>

          <Box visibleFrom="sm">
            <NavLinks />
          </Box>

          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" color="var(--mantine-color-cyan-4)" />
        </Group>
      </Container>

      <Drawer opened={opened} onClose={close} size="xs" position="right" title={profile.name} styles={{ header: { background: '#000' }, content: { background: '#000' } }}>
        <Stack>
          <NavLinks vertical onClick={close} />
        </Stack>
      </Drawer>
    </Box>
  )
}
