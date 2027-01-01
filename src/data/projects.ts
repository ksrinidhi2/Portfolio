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
  /** Live site, shown as a button on the project page. Leave out if none. */
  liveUrl?: string
  /** GitHub repository, shown as a button on the project page. */
  repoUrl?: string
  /** How screenshots are arranged: side by side (default), stacked, or phone-sized. */
  layout?: 'row' | 'stack' | 'phones'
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
    liveUrl: 'https://uni-link-eta.vercel.app/',
    repoUrl: 'https://github.com/ksrinidhi2/UniLink',
    layout: 'stack',
    summary:
      'A campus-only platform where students find lost belongings, buy and sell, borrow and lend, and message each other, instead of using scattered WhatsApp groups.',
    tech: ['HTML, CSS, JavaScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Cloudinary'],
    facts: [
      { label: 'Overview', value: 'A campus-only platform for students.' },
      { label: 'Features', value: 'Lost & Found, Marketplace, Borrow & Lend, Messaging, Notifications.' },
      { label: 'My role', value: 'Team lead.' },
    ],
    screens: [
      { src: '/projects/unilink-1.png', alt: 'UniLink home page showing recently listed items' },
      { src: '/projects/unilink-2.png', alt: 'UniLink landing page' },
    ],
  },
  {
    id: 'memogram',
    name: 'MEMOGRAM',
    meta: 'Smart India Hackathon 2026 • Team AspireGen',
    tagline: 'Gentle memory support for elderly users.',
    repoUrl: 'https://github.com/RohithaGuduru/MemoGram',
    layout: 'phones',
    summary:
      'An AI-enabled cognitive gaming and memory assistance app for elderly users with memory difficulties and dementia, with a separate caretaker portal.',
    tech: [],
    facts: [
      { label: 'Overview', value: 'Cognitive games, medication and hydration reminders, and caretaker monitoring.' },
      { label: 'Games', value: 'Seven cognitive games with adaptive difficulty.' },
      { label: 'Event', value: 'Smart India Hackathon 2026' },
      { label: 'Team', value: 'AspireGen' },
    ],
    screens: [
      { src: '/projects/memogram-1.png', alt: 'MEMOGRAM welcome screen' },
      { src: '/projects/memogram-2.png', alt: 'MEMOGRAM role selection screen' },
    ],
  },
  {
    id: 'hotel404',
    name: 'Hotel 404',
    meta: 'haX.baby 404 Hackathon • Interactive web experience',
    tagline: 'You came looking for a page. The hotel was looking for you.',
    liveUrl: 'https://404-hackathon-mocha.vercel.app/',
    repoUrl: 'https://github.com/ksrinidhi2/404-hackathon',
    layout: 'stack',
    summary:
      'An interactive horror 404 page that turns a missing URL into an escape-room story set in a haunted hotel.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS', 'LocalStorage'],
    facts: [
      { label: 'Overview', value: 'A missing page becomes a cinematic escape room.' },
      { label: 'Features', value: 'Puzzles, hidden clues, multiple endings, sound controls.' },
      { label: 'Event', value: 'haX.baby 404 Hackathon' },
      { label: 'Team', value: 'Two members.' },
      { label: 'My role', value: 'To be added.' },
    ],
    screens: [
      { src: '/projects/hotel404-1.png', alt: 'Hotel 404 entrance and title screen' },
      { src: '/projects/hotel404-2.png', alt: 'Hotel 404 reception hall' },
    ],
  },
]
