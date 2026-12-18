'use client'
import { useEffect, useRef } from 'react'

export default function Snowfall({ density = 60 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let flakes = []

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    function init() {
      flakes = []
      for (let i = 0; i < density; i++) {
        flakes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2.5 + 0.5,
          d: Math.random() * 1 + 0.5,
          wind: Math.random() * 0.5 - 0.25,
        })
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      ctx.beginPath()
      for (const f of flakes) {
        ctx.moveTo(f.x, f.y)
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true)
      }
      ctx.fill()

      for (const f of flakes) {
        f.y += f.d
        f.x += f.wind
        if (f.y > canvas.height) {
          f.y = -5
          f.x = Math.random() * canvas.width
        }
        if (f.x > canvas.width) f.x = 0
        if (f.x < 0) f.x = canvas.width
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    init()
    draw()

    window.addEventListener('resize', () => {
      resize()
      init()
    })

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-20"
    />
  )
}