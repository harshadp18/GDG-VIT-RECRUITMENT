'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ChevronDown, Check, CircleCheckBig, LoaderCircle, Plus } from 'lucide-react'
import { GdgMark } from './GdgMark'
import { DOMAINS } from '@/lib/domains'

const YEARS = [
  { value: 'FE', label: 'FE — First Year' },
  { value: 'SE', label: 'SE — Second Year' },
  { value: 'TE', label: 'TE — Third Year' },
  { value: 'BE', label: 'BE — Final Year' },
]

const SKILL_SUGGESTIONS = [
  'React',
  'Python',
  'Figma',
  'Git',
  'Node.js',
  'UI/UX',
  'Public Speaking',
  'Video Editing',
]

const MAX_INSPIRE = 500

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-gdg-red">*</span>}
      </span>
      {children}
    </label>
  )
}

const inputCls =
  'w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-shadow focus:ring-2 focus:ring-gdg-blue/60'

function Select({
  value,
  placeholder,
  options,
  onChange,
}: {
  value: string
  placeholder: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const selected = options.find((o) => o.value === value)

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`${inputCls} flex items-center justify-between text-left focus-visible:ring-gdg-blue`}
      >
        <span className={selected ? 'text-foreground' : 'text-muted-foreground/60'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute z-10 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-border bg-popover p-1 shadow-xl"
          >
            {options.map((o) => (
              <li key={o.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(o.value)
                    setOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-popover-foreground transition-colors hover:bg-accent"
                >
                  {o.label}
                  {value === o.value && <Check className="h-4 w-4 text-gdg-blue" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ApplyModal({
  open,
  onClose,
  initialDomain,
}: {
  open: boolean
  onClose: () => void
  initialDomain?: string
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [year, setYear] = useState('')
  const [domain, setDomain] = useState('')
  const [skills, setSkills] = useState('')
  const [experience, setExperience] = useState('')
  const [inspire, setInspire] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    if (open && initialDomain) setDomain(initialDomain)
  }, [open, initialDomain])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      setStatus('idle')
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  function validEmail(v: string) {
    return /^[^\s@]+@[^\s@]+\.edu$/.test(v.trim())
  }

  function addSkill(s: string) {
    setSkills((prev) => {
      const parts = prev
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
      if (parts.includes(s)) return prev
      return [...parts, s].join(', ')
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validEmail(email)) {
      setEmailError('Please use your college email ending in .edu')
      return
    }
    setEmailError('')
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1600))
    setStatus('success')
  }

  const canSubmit = name && email && year && domain && inspire

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-border bg-background p-2">
                  <GdgMark className="h-5 w-8" />
                </div>
                <div>
                  <h2
                    id="apply-title"
                    className="text-base font-semibold text-foreground"
                  >
                    Join GDG Community
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Core Recruitment 2026–27
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {status === 'success' ? (
              <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gdg-green/10 text-gdg-green">
                  <CircleCheckBig className="h-9 w-9" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Application submitted!
                </h3>
                <p className="max-w-sm text-pretty text-sm text-muted-foreground">
                  Thanks, {name.split(' ')[0] || 'there'}. The GDG VITM core team
                  will review your application and reach out over email soon.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 overflow-y-auto px-6 py-6"
              >
                <Field label="Full Name" required>
                  <input
                    className={inputCls}
                    placeholder="Ada Lovelace"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </Field>

                <Field label="Email Address" required>
                  <input
                    type="email"
                    className={`${inputCls} ${emailError ? 'ring-2 ring-gdg-red/60' : ''}`}
                    placeholder="you@college.edu"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (emailError) setEmailError('')
                    }}
                    required
                  />
                  {emailError && (
                    <span className="mt-1 block text-xs text-gdg-red">
                      {emailError}
                    </span>
                  )}
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Academic Year" required>
                    <Select
                      value={year}
                      placeholder="Select year"
                      options={YEARS}
                      onChange={setYear}
                    />
                  </Field>
                  <Field label="Preferred Domain" required>
                    <Select
                      value={domain}
                      placeholder="Select domain"
                      options={DOMAINS.map((d) => ({
                        value: d.id,
                        label: d.title,
                      }))}
                      onChange={setDomain}
                    />
                  </Field>
                </div>

                <Field label="Relevant Skills">
                  <textarea
                    className={`${inputCls} min-h-20 resize-none`}
                    placeholder="React, Figma, public speaking..."
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SKILL_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => addSkill(s)}
                        className="flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-gdg-blue/50 hover:text-foreground"
                      >
                        <Plus className="h-3 w-3" />
                        {s}
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="Past Experience & Projects">
                  <textarea
                    className={`${inputCls} min-h-20 resize-none`}
                    placeholder="Describe your work and paste links to projects, GitHub, portfolio..."
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </Field>

                <Field label="What inspires you to be part of this team?" required>
                  <textarea
                    className={`${inputCls} min-h-24 resize-none`}
                    placeholder="Tell us what motivates you..."
                    value={inspire}
                    maxLength={MAX_INSPIRE}
                    onChange={(e) => setInspire(e.target.value)}
                    required
                  />
                  <span className="mt-1 block text-right text-xs text-muted-foreground">
                    {inspire.length}/{MAX_INSPIRE}
                  </span>
                </Field>

                <div className="mt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!canSubmit || status === 'loading'}
                    className="inline-flex min-w-40 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gdg-blue via-gdg-green to-gdg-red px-6 py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
                  >
                    {status === 'loading' ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Application'
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
