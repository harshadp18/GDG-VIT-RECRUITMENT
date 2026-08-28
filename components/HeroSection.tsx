'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

export function HeroSection() {
  return (
    <section id="home" className="relative mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-6 lg:px-8 lg:pt-32">
      <div className="absolute inset-0 -z-10 gdg-grid opacity-30" aria-hidden="true" />

      <motion.div
        className="relative flex min-h-[40vh] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-border text-center md:min-h-[60vh]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-08-28%20011637-eCkeZfJimwk7j1b8MBzSb2hUoWtaMw.png"
          alt="Real GDG VITM student group gathered at a community event"
          fill
          priority
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          sizes="(max-width: 1024px) 100vw, 1200px"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/55 to-background/90" aria-hidden="true" />

        <div className="relative z-10 flex max-w-4xl flex-col items-center px-6 py-20 sm:px-10">
          <h1 className="text-balance text-5xl font-bold leading-[0.95] tracking-tight text-foreground md:text-7xl">
            <span className="block">BE A PART OF</span>
            <span className="gdg-text-gradient block font-mono">GDG-VITM 26-27</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">
            Be part of something bigger. Choose your domain, hone your craft, and build with Google Developer Groups VITM.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
