'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { DOMAINS, GDG_HEX, type Domain } from '@/lib/domains'

function DomainCard({
  domain,
  onApply,
  className,
}: {
  domain: Domain
  onApply: (id: string) => void
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 18,
  })

  const hex = GDG_HEX[domain.color]
  const Icon = domain.icon

  function handleMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function reset() {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 transition-colors ${className ?? ''}`}
    >
      {/* glow border on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${hex}, 0 0 32px -6px ${hex}`,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${hex}1f`, color: hex }}
        >
          <Icon className="h-5 w-5" />
        </div>

      </div>

      <h3
        className={`mt-4 font-semibold tracking-tight text-foreground ${domain.featured ? 'text-2xl' : 'text-lg'}`}
      >
        {domain.title}
      </h3>
      <p
        className={`mt-2 text-pretty leading-relaxed text-muted-foreground ${domain.featured ? 'text-base' : 'text-sm'}`}
      >
        {domain.description}
      </p>

      <button
        onClick={() => onApply(domain.id)}
        className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold transition-colors"
        style={{ color: hex }}
      >
        Apply
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.div>
  )
}

export function DomainsBento({
  onApply,
}: {
  onApply: (id: string) => void
}) {
  return (
    <section
      id="domains"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-12 max-w-2xl">
        <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Find where you belong
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          Eight teams, one community. Pick the craft you want to master and
          apply directly to that domain.
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        style={{ perspective: 1200 }}
      >
        {DOMAINS.map((domain) => (
          <DomainCard
            key={domain.id}
            domain={domain}
            onApply={onApply}
          />
        ))}
      </div>
    </section>
  )
}
