'use client'

import { useState } from 'react'
import Hero3D from '@/components/Hero3D'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { DomainsBento } from '@/components/DomainsBento'
import { WhyJoin } from '@/components/WhyJoin'
import { Footer } from '@/components/Footer'
import { GdgCursor } from '@/components/GdgCursor'
import { ApplyModal } from '@/components/ApplyModal'

export default function Page() {
  const [introDone, setIntroDone] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedDomain, setSelectedDomain] = useState<string | undefined>(
    undefined,
  )

  function openApply(domainId?: string) {
    setSelectedDomain(domainId)
    setModalOpen(true)
  }

  return (
    <>
      <GdgCursor />
      {!introDone && <Hero3D onDone={() => setIntroDone(true)} />}

      <Navbar onApply={() => openApply()} />

      <main>
        <HeroSection />
        <DomainsBento onApply={(id) => openApply(id)} />
        <WhyJoin />
        <Footer />
      </main>

      <ApplyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialDomain={selectedDomain}
      />
    </>
  )
}
