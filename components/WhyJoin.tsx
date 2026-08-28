'use client'

import { motion } from 'motion/react'
import { GraduationCap, Hammer, Network } from 'lucide-react'

const FEATURES = [
  {
    icon: GraduationCap,
    title: 'Learn & Grow',
    description:
      'Exclusive bootcamps, workshops, and direct guidance from Google Developer Experts.',
    glow: 'hover:shadow-[0_0_15px_rgba(234,67,53,0.3)]',
    ring: 'hover:border-red-500',
    accent: 'text-gdg-red',
    bg: 'bg-gdg-red/10',
  },
  {
    icon: Hammer,
    title: 'Build Real Projects',
    description:
      'Ship production-ready open-source platforms and build hackathon-winning software.',
    glow: 'hover:shadow-[0_0_15px_rgba(52,168,83,0.3)]',
    ring: 'hover:border-green-500',
    accent: 'text-gdg-green',
    bg: 'bg-gdg-green/10',
  },
  {
    icon: Network,
    title: 'Network & Connect',
    description:
      'Global dev community network, tech leaders, and inter-college hackathons.',
    glow: 'hover:shadow-[0_0_15px_rgba(66,133,244,0.3)]',
    ring: 'hover:border-blue-500',
    accent: 'text-gdg-blue',
    bg: 'bg-gdg-blue/10',
  },
]

export function WhyJoin() {
  return (
    <section
      id="why-join"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-12 max-w-2xl">
        <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Why join GDG VITM?
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group rounded-3xl border border-border bg-card p-8 transition-all duration-300 ${feature.glow} ${feature.ring}`}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.bg} ${feature.accent}`}
            >
              <feature.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
              {feature.title}
            </h3>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
