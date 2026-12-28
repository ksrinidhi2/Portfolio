/**
 * Projects shown on the site. Screenshots go in public/projects/ with the
 * file names below. Until a file exists, a labelled placeholder is shown.
 */
export type Screen = { src: string; alt: string }
export type Fact = { label: string; value: string }

export type Project = {
  id: string
  name: string
  meta: string
  tagline?: string
  summary: string
  tech: string[]
  facts: Fact[]
  screens: Screen[]
}

export const projects: Project[] = [
  {
    id: 'unilink',
    name: 'UniLink',
    meta: 'Team Lead • Completed',
    tagline: 'Campus. Community. Connection.',
    summary: 'A community marketplace for VIT-AP, completed by a team I led in one month.',
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Gemini API'],
    facts: [
      { label: 'Overview', value: 'A community marketplace for VIT-AP.' },
      { label: 'My role', value: 'Team lead.' },
      { label: 'Status', value: 'Completed, built in one month.' },
    ],
    screens: [{ src: '/projects/unilink-1.png', alt: 'UniLink screen' }],
  },
  {
    id: 'memogram',
    name: 'MEMOGRAM',
    meta: 'Smart India Hackathon 2026 • Team AspireGen',
    summary: 'A dementia-support app built for Smart India Hackathon 2026.',
    tech: [],
    facts: [
      { label: 'Overview', value: 'A dementia-support app.' },
      { label: 'Event', value: 'Smart India Hackathon 2026' },
      { label: 'Team', value: 'AspireGen' },
    ],
    screens: [
      { src: '/projects/memogram-1.png', alt: 'MEMOGRAM app screen' },
      { src: '/projects/memogram-2.png', alt: 'Second MEMOGRAM app screen' },
    ],
  },
  {
    id: 'hotel404',
    name: 'Hotel 404',
    meta: 'Interactive web experience',
    summary: 'Concept and my role to be added.',
    tech: [],
    facts: [{ label: 'Format', value: 'Interactive web experience' }],
    screens: [
      { src: '/projects/hotel404-1.png', alt: 'Hotel 404 scene' },
      { src: '/projects/hotel404-2.png', alt: 'Second Hotel 404 scene' },
    ],
  },
]
