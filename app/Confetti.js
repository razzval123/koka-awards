'use client'
import { useEffect } from 'react'

export default function Confetti() {
  useEffect(() => {
    let mounted = true
    import('canvas-confetti').then((mod) => {
      if (!mounted) return
      const confetti = mod.default
      const end = Date.now() + 3000
      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        })
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        })
        if (Date.now() < end) requestAnimationFrame(frame)
      }
      frame()
    })
    return () => { mounted = false }
  }, [])
  return null
}