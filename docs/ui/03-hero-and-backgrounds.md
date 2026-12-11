# 3. Hero and animated backgrounds

## Hero elements

| Element | Look |
| --- | --- |
| Area | At least 92vh, content centred both ways, max 680px wide, 80px vertical padding |
| Static glow | Cyan radial glows at 15% 20% (16% strength) and 85% 5% (8%) on black |
| Headline | h1, 50px (34px below 768px), line height 1.15; name in cyan gradient with glow |
| Cursor | Cyan block, 0.55ch wide, blinks every second |
| Intro | 20px (18px on mobile), weight 500, gray.3 |
| Tech line | 14px cyan mono, begins with `$` |
| Buttons | 40px above, 16px apart: solid **Download Resume** and outline **Learn More** |

## Typing effect

Waits 400ms, types at 90ms a letter, holds 2s, erases at 45ms a letter, waits 500ms, repeats.

## Animated network

| Setting | Value |
| --- | --- |
| Dots | 1 to 2.4px, one per 14,000px², max 110, speed up to 0.55px per frame on each axis |
| Links | Under 140px apart, up to 28% opacity |
| Pointer links | Within 196px, up to 60% opacity |
| Pulses | Up to 14, 2.2px, `#dcfffc` with 12px cyan glow |
| Glows | Three at 16% opacity: cyan, blue `rgb(0,140,255)`, cyan; radius 28% of the longer side |
| Fade | Hero canvas fades over its top and bottom 18% |

The same component draws the side background: one screen high, pinned while the lower sections scroll, visible only outside the central 1000px (at least 48px each side), fading over 240px at both ends.

It animates even when the visitor asks for reduced motion. This is intentional.

## Checklist

- [ ] Name types, erases and repeats
- [ ] Dots move, pulses travel, lines reach for the pointer
- [ ] No hard edge at the top or bottom of the hero
- [ ] Side effect stays at the edges and blocks no clicks

## Source (use exactly as written)

### `src/components/Hero.jsx`

````jsx
import { useEffect, useState } from 'react'
import { Box, Container, Title, Text, Group, Button, VisuallyHidden } from "@mantine/core";
import { IconDownload, IconArrowDown } from "@tabler/icons-react";
import { profile } from "../data/portfolioData";
import HeroBackground from "./HeroBackground";

const GREETING = "Hi, I'm "

function useTyping(total, { typeSpeed = 90, eraseSpeed = 45, startDelay = 400, holdFull = 2000, holdEmpty = 500 } = {}) {
  const [count, setCount] = useState(0)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    let delay
    let next
    if (!erasing) {
      if (count >= total) {
        delay = holdFull
        next = () => setErasing(true)
      } else {
        delay = count === 0 ? startDelay : typeSpeed
        next = () => setCount((c) => c + 1)
      }
    } else if (count <= 0) {
      delay = holdEmpty
      next = () => setErasing(false)
    } else {
      delay = eraseSpeed
      next = () => setCount((c) => c - 1)
    }
    const id = setTimeout(next, delay)
    return () => clearTimeout(id)
  }, [count, erasing, total, typeSpeed, eraseSpeed, startDelay, holdFull, holdEmpty])

  return count
}

export default function Hero() {
  const nameLen = profile.name.length
  const typed = useTyping(GREETING.length + nameLen)
  const greetingShown = Math.min(typed, GREETING.length)
  const nameShown = Math.max(typed - GREETING.length, 0)

    return (
        <Box
            id="home"
            pos="relative"
            className="grid-bg"
            style={{
                minHeight: "92vh",
                display: "flex",
                alignItems: "center",
                background:
                    "radial-gradient(circle at 15% 20%, rgba(10, 247, 235, 0.16), transparent 42%), radial-gradient(circle at 85% 5%, rgba(10, 247, 235, 0.08), transparent 45%), #000",
                overflow: "hidden",
            }}
        >
            <HeroBackground />
            <Container size="lg" py={80} style={{ position: "relative", zIndex: 1 }}>
                <Group justify="center" align="center">
                    <Box style={{ maxWidth: 680, textAlign: "center" }}>
                        <Title order={1} fz={{ base: 34, sm: 50 }} lh={1.15} c="gray.0">
                            {/* Full text for screen readers and search engines; the typed copy is decoration. */}
                            <VisuallyHidden>{`${GREETING}${profile.name}`}</VisuallyHidden>
                            <span>
                <span aria-hidden="true">
                  {GREETING.slice(0, greetingShown)}
                  <span className="gradient-text">{profile.name.slice(0, nameShown)}</span>
                  <span className="terminal-cursor">&nbsp;</span>
                </span>
              </span>
            </Title>
                        <Text fz={{ base: "lg", sm: "xl" }} c="gray.3" mt="md" fw={500}>
                            {profile.title}
                        </Text>
                        <Text c="cyan.4" mt="md" fz="sm" className="mono">
                            $ {profile.tagline.replace(/ \| /g, " ")}
                        </Text>

                        <Group mt={40} gap="md" justify="center">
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
                                        color: "#000",
                                        fontWeight: 700,
                                        boxShadow: "0 0 24px rgba(10, 247, 235, 0.45)",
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
                </Group>
            </Container>
        </Box>
    );
}
````

### `src/components/HeroBackground.jsx`

````jsx
import { useEffect, useRef } from 'react'

const LINK = 140 // px: dots closer than this are joined
const AREA_PER_DOT = 14000 // px² of hero per dot
const MAX_DOTS = 110
const PULSES = 14 // lights travelling between dots at once
// Soft glows that wander around: position and travel are fractions of the hero size.
const ORBS = [
  { x: 0.2, y: 0.3, travel: 0.14, speed: 0.00031, color: '10, 247, 235' },
  { x: 0.8, y: 0.35, travel: 0.12, speed: 0.00023, color: '0, 140, 255' },
  { x: 0.55, y: 0.8, travel: 0.18, speed: 0.00017, color: '10, 247, 235' },
]

export default function HeroBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const pointer = { x: -9999, y: -9999 }
    let dots = []
    let pulses = []
    let width = 0
    let height = 0
    let frame

    const line = (a, b, reach, strength) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y)
      if (distance >= reach) return
      ctx.strokeStyle = `rgba(10, 247, 235, ${(1 - distance / reach) * strength})`
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }

    const drawOrbs = (time) => {
      const radius = Math.max(width, height) * 0.28
      ORBS.forEach((orb) => {
        const x = width * (orb.x + Math.sin(time * orb.speed) * orb.travel)
        const y = height * (orb.y + Math.cos(time * orb.speed * 1.3) * orb.travel)
        const glow = ctx.createRadialGradient(x, y, 0, x, y, radius)
        glow.addColorStop(0, `rgba(${orb.color}, 0.16)`)
        glow.addColorStop(1, `rgba(${orb.color}, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
      })
    }

    const drawPulses = () => {
      // Start new pulses on random pairs of linked dots.
      for (let tries = 0; tries < 20 && pulses.length < PULSES && dots.length > 1; tries++) {
        const from = dots[Math.floor(Math.random() * dots.length)]
        const to = dots[Math.floor(Math.random() * dots.length)]
        const distance = Math.hypot(from.x - to.x, from.y - to.y)
        if (from !== to && distance < LINK) pulses.push({ from, to, t: 0 })
      }
      pulses = pulses.filter((pulse) => (pulse.t += 0.018) < 1)
      ctx.fillStyle = '#dcfffc'
      ctx.shadowColor = '#0af7eb'
      ctx.shadowBlur = 12
      pulses.forEach(({ from, to, t }) => {
        ctx.beginPath()
        ctx.arc(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t, 2.2, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.shadowBlur = 0
    }

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height)
      drawOrbs(time)
      dots.forEach((dot, i) => {
        dot.x += dot.vx
        dot.y += dot.vy
        if (dot.x < 0 || dot.x > width) dot.vx *= -1
        if (dot.y < 0 || dot.y > height) dot.vy *= -1
        for (let j = i + 1; j < dots.length; j++) line(dot, dots[j], LINK, 0.28)
        line(dot, pointer, LINK * 1.4, 0.6)
        ctx.fillStyle = 'rgba(10, 247, 235, 0.7)'
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2)
        ctx.fill()
      })
      drawPulses()
      frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots = Array.from({ length: Math.min(MAX_DOTS, Math.round((width * height) / AREA_PER_DOT)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        r: 1 + Math.random() * 1.4,
      }))
      pulses = []
      cancelAnimationFrame(frame)
      draw()
    }

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('pointermove', onMove)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}
    />
  )
}
````

### `src/components/SideBackground.jsx`

````jsx
import HeroBackground from './HeroBackground'

// Repeats the hero's background along the left and right edges of the sections inside it.
export default function SideBackground({ children }) {
  return (
    <div className="side-bg">
      {children}
      <div className="side-bg-layer" aria-hidden="true">
        <div className="side-bg-view">
          <HeroBackground />
        </div>
      </div>
    </div>
  )
}
````
