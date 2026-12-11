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
