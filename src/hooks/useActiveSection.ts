import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view so navigation can reflect it.
 * Uses a single rAF-throttled scroll listener — cheaper than one observer per section.
 */
export function useActiveSection(sectionIds: readonly string[], fallback: string) {
  const [active, setActive] = useState(fallback)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 160
      let current = fallback

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= offset) {
          current = id
        }
      }

      // React bails out when the value is unchanged.
      setActive(current)
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [sectionIds, fallback])

  return active
}
