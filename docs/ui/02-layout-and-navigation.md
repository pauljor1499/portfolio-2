# 2. Layout and navigation

## Page order

Progress bar, navbar, hero, then About, Services, Experience, Projects, Contact and Resume file (these six wrapped in the side background), then footer. At `#how-it-works` everything between the navbar and the footer is replaced by the simulator (document 9), downloaded only then.

## Elements

| Element | Look | Behaviour |
| --- | --- | --- |
| Progress bar | Fixed top, 3px, gradient `#00b0a6` to `#0af7eb`, cyan glow, above everything | Width follows scroll position |
| Navbar | Sticky, 12px vertical padding | Transparent at top; after 12px scroll gets 85% black, 10px blur, cyan bottom border and glow (200ms) |
| Brand | 32px logo, 10px gap, name in 18px weight 800 mono | Goes to `#home` |
| Nav links | 14px mono, weight 500, gray.3, 0.5px letter spacing, 32px apart | Hover: cyan text, glowing underline grows from left |
| Burger | Cyan, below 992px only | Opens the drawer |
| Drawer | Right side, size `xs`, black, name as title, links stacked 16px apart | Closes when a link is chosen |
| Footer | Black, 20px vertical padding, faint cyan top line, centred 12px gray.6 mono | Year updates itself |
| Back to top | Round 48px solid cyan button with glow, 24px from the bottom right | Slides in after 400px of scroll; scrolls smoothly to the top |
| Scroll reveal | Anything with `.reveal` | Fades and slides in when 12% visible; replays on every re-entry |

## Checklist

- [ ] Navbar changes style once the page is scrolled
- [ ] Below 992px the links are replaced by the burger
- [ ] Progress bar reaches full width at the bottom
- [ ] Back-to-top button appears after scrolling and returns to the top
- [ ] Items fade in again after scrolling away and back

## Source (use exactly as written)

### `src/App.jsx`

````jsx
import { lazy, Suspense } from 'react'
import { Box, Center, Loader } from '@mantine/core'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Resume from './components/Resume'
import ResumeFile from './components/ResumeFile'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SideBackground from './components/SideBackground'
import ScrollProgress from './components/ScrollProgress'
import ScrollTop from './components/ScrollTop'
import ViewBoundary from './components/ViewBoundary'
import useScrollReveal from './useScrollReveal'
import useHashView from './useHashView'

// Downloaded only when the visitor opens it.
const SimulatorView = lazy(() => import('./components/simulator/SimulatorView'))

export default function App() {
  useScrollReveal()
  const view = useHashView()
  return (
    <Box style={{ background: '#000', minHeight: '100vh' }}>
      <ScrollProgress />
      <Navbar />
      {view === 'simulator' ? (
        <ViewBoundary>
          <Suspense
            fallback={
              <Center h="80vh">
                <Loader color="cyan" />
              </Center>
            }
          >
            <SimulatorView />
          </Suspense>
        </ViewBoundary>
      ) : (
        <>
          <Hero />
          <SideBackground>
            <About />
            <Services />
            <Resume />
            <Portfolio />
            <Contact />
            <ResumeFile />
          </SideBackground>
        </>
      )}
      <Footer />
      <ScrollTop />
    </Box>
  )
}
````

### `src/components/Navbar.jsx`

````jsx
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

          <Box visibleFrom="md">
            <NavLinks />
          </Box>

          <Burger opened={opened} onClick={toggle} hiddenFrom="md" color="var(--mantine-color-cyan-4)" />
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
````

### `src/components/ScrollProgress.jsx`

````jsx
import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: 3,
        width: `${progress * 100}%`,
        background: 'linear-gradient(90deg, #00b0a6, #0af7eb)',
        boxShadow: '0 0 10px #0af7eb',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    />
  )
}
````

### `src/components/ScrollTop.jsx`

````jsx
import { Affix, ActionIcon, Transition } from '@mantine/core'
import { useWindowScroll } from '@mantine/hooks'
import { IconArrowUp } from '@tabler/icons-react'

export default function ScrollTop() {
  const [{ y }, scrollTo] = useWindowScroll()

  return (
    <Affix position={{ bottom: 24, right: 24 }} zIndex={150}>
      <Transition transition="slide-up" mounted={y > 400}>
        {(styles) => (
          <ActionIcon
            size={48}
            radius="xl"
            color="cyan"
            aria-label="Scroll to top"
            onClick={() => scrollTo({ y: 0 })}
            style={{ ...styles, color: '#000', boxShadow: '0 0 24px rgba(10, 247, 235, 0.45)' }}
          >
            <IconArrowUp size={24} />
          </ActionIcon>
        )}
      </Transition>
    </Affix>
  )
}
````

### `src/components/Footer.jsx`

````jsx
import { Box, Container, Text } from "@mantine/core";
import { profile } from "../data/portfolioData";

export default function Footer() {
    return (
        <Box component="footer" py="lg" style={{ background: "#000", borderTop: "1px solid rgba(10,247,235,0.15)" }}>
            <Container size="lg">
                <Text ta="center" fz="xs" c="gray.6" className="mono">
                    © {new Date().getFullYear()} {profile.name}
                </Text>
            </Container>
        </Box>
    );
}
````

### `src/useScrollReveal.js`

````js
import { useEffect } from 'react'

// Adds the "visible" class to .reveal elements while they are in view and removes it when they leave.
export default function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // toggle, so the effect plays again every time the element re-enters the viewport
          entry.target.classList.toggle('visible', entry.isIntersecting)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const watch = (root) => {
      if (root.matches?.('.reveal')) io.observe(root)
      root.querySelectorAll?.('.reveal').forEach((el) => io.observe(el))
    }

    watch(document.body)
    // pick up elements React adds later (e.g. when the portfolio filter changes)
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) m.addedNodes.forEach((n) => n.nodeType === 1 && watch(n))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
````

### `src/useHashView.js`

````js
import { useEffect, useRef, useState } from 'react'

const SIMULATOR_HASH = '#how-it-works'

const read = () => (window.location.hash === SIMULATOR_HASH ? 'simulator' : 'home')

// Chooses between the portfolio and the simulator from the address, without a router.
export default function useHashView() {
  const [view, setView] = useState(read)
  const previous = useRef(view)

  useEffect(() => {
    const onChange = () => setView(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    if (previous.current === view) return
    previous.current = view
    // The target section did not exist when the browser first tried to scroll to it.
    const target = view === 'home' && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [view])

  return view
}
````

### `src/components/ViewBoundary.jsx`

````jsx
import { Component } from 'react'
import { Button, Stack, Text } from '@mantine/core'

// Shown if the simulator's code fails to download.
export default class ViewBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <Stack align="center" py={120} role="alert">
        <Text c="gray.3">This part of the page could not be loaded.</Text>
        <Button variant="outline" color="cyan.4" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </Stack>
    )
  }
}
````
