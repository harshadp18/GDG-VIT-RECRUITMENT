'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { GdgMark } from './GdgMark'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Domains', href: '#domains' },
  { label: 'Why Join', href: '#why-join' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ onApply }: { onApply: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <GdgMark className="h-6 w-9" />
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block">
            Google Developer Groups{' '}
            <span className="text-muted-foreground">VITM</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-px h-px scale-x-0 bg-gdg-blue transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onApply}
            className="relative overflow-hidden rounded-full bg-gradient-to-r from-gdg-blue via-gdg-green to-gdg-red px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_-4px] shadow-gdg-blue/60 transition-all hover:shadow-[0_0_28px_0px] hover:shadow-gdg-blue/60"
          >
            Apply Now
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border/50 bg-background/95 px-4 py-3 backdrop-blur-md md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
