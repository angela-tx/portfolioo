import { useEffect } from 'react'
import './HomeCursorTrail.css'

export const HomeCursorTrail = () => {
  useEffect(() => {
    const motion = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const particles = new Set<HTMLSpanElement>()
    const colors = ['#718fb5', '#b4bfce', '#b5a7dc']
    const shapes = ['star', 'dust', 'spark', 'star', 'moon', 'dust', 'star', 'glint']
    let index = 0
    let last: { x: number; y: number; time: number } | undefined

    const handlePointerMove = ({ pointerType, clientX: x, clientY: y, timeStamp: time }: PointerEvent) => {
      if (!motion.matches || pointerType !== 'mouse') return
      if (last && (time - last.time < 115 || Math.hypot(x - last.x, y - last.y) < 26)) return
      last = { x, y, time }

      const particle = document.createElement('span')
      const shape = shapes[index % shapes.length]
      particle.className = `stardust stardust-${shape}`
      particle.setAttribute('aria-hidden', 'true')
      particle.style.left = `${x}px`
      particle.style.top = `${y}px`
      particle.style.width = `${(shape === 'moon' ? 13 : 9) + Math.random() * 5}px`
      particle.style.setProperty('--drift', `${Math.random() * 24 - 12}px`)
      particle.style.rotate = `${Math.random() * 50 - 25}deg`
      particle.style.backgroundColor = colors[index++ % colors.length]
      document.body.appendChild(particle)
      particles.add(particle)
      particle.onanimationend = () => {
        particle.remove()
        particles.delete(particle)
      }
    }

    const clear = () => {
      particles.forEach(particle => particle.remove())
      particles.clear()
      last = undefined
    }

    motion.addEventListener('change', clear)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      motion.removeEventListener('change', clear)
      window.removeEventListener('pointermove', handlePointerMove)
      clear()
    }
  }, [])

  return null
}
