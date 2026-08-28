import {
  CodeXml,
  Palette,
  GitBranch,
  Camera,
  Megaphone,
  FileText,
  CalendarCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type GdgColor = 'blue' | 'red' | 'yellow' | 'green'

export interface Domain {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: GdgColor
  tags?: string[]
  featured?: boolean
}

export const DOMAINS: Domain[] = [
  {
    id: 'tech',
    title: 'Tech',
    description:
      'Web & app development, cloud computing, AI/ML, and core software engineering.',
    icon: CodeXml,
    color: 'blue',
    tags: ['Next.js', 'Python', 'GCP', 'FastAPI'],
    featured: true,
  },
  {
    id: 'design',
    title: 'Design & UI/UX',
    description:
      'User experience, wireframing, prototyping, brand visuals, and 3D web design.',
    icon: Palette,
    color: 'red',
  },
  {
    id: 'open-source',
    title: 'Open Source',
    description: 'Community projects, Git workflows, and developer tooling.',
    icon: GitBranch,
    color: 'green',
  },
  {
    id: 'media',
    title: 'Media',
    description:
      'Photography, visual storytelling, aftermovies, and promotional teasers.',
    icon: Camera,
    color: 'yellow',
  },
  {
    id: 'documentation',
    title: 'Documentation',
    description: 'Technical writing, editorial blogs, and event reports.',
    icon: FileText,
    color: 'blue',
  },
  {
    id: 'outreach',
    title: 'Outreach & PR',
    description:
      'Campus outreach, community partnerships, and social media growth.',
    icon: Megaphone,
    color: 'red',
  },
  {
    id: 'management',
    title: 'Management',
    description: 'Logistics, event execution, and speaker coordination.',
    icon: CalendarCheck,
    color: 'green',
  },
  {
    id: 'finance',
    title: 'Finance & Sponsorship',
    description: 'Corporate partnerships and budget management.',
    icon: Wallet,
    color: 'yellow',
  },
]

export const GDG_HEX: Record<GdgColor, string> = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC04',
  green: '#34A853',
}
