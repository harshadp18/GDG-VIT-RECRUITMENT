'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { GdgMark } from './GdgMark'

export function GdgCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-80)
  const y = useMotionValue(-80)
  const springX = useSpring(x, { stiffness: 700, damping: 35, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 700, damping: 35, mass: 0.25 })

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener('change', update)
    if (!media.matches) return () => media.removeEventListener('change', update)

    const move = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    >
      <div className="rounded-full border border-border/60 bg-background/80 p-1.5 shadow-lg backdrop-blur-sm">
        <GdgMark className="h-7 w-7" />
      </div>
    </motion.div>
  )
}
