'use client'

import { Globe } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { GdgMark } from './GdgMark'

const SOCIALS = [
  { icon: Globe, href: 'https://gdgsite.vercel.app/', label: 'Website' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/company/google-developer-groups-vit-mumbai/', label: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/gdg_vit', label: 'Instagram' },
  { icon: FaGithub, href: 'https://github.com/GDGVITM', label: 'GitHub' },
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-zinc-800 py-10 text-center">
          <p className="text-sm text-zinc-400 sm:text-base">
            For all updates Join{' '}
            <a
              href="https://chat.whatsapp.com/BZBlTDTw1drGZG86XrKJnO?s=sh&p=a&ilr=4"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-green-500 transition-colors hover:text-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            >
              our WhatsApp Community →
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <GdgMark className="h-7 w-11" />
              <span className="font-semibold text-foreground">
                Google Developer Groups VITM
              </span>
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">
              Building a community of developers, designers, and innovators passionate about Google technologies.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
