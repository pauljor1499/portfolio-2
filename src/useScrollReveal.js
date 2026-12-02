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
