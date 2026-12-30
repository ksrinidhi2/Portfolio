/** Skill groups from your resume. Only skills you have listed appear here. */
export type Skill = {
  name: string
  /** Two-letter stand-in, shown only when there is no official logo. */
  abbr: string
  color: string
  /** Official brand logo in public/logos/. Omit for skills with no brand logo. */
  logo?: string
}
export type SkillGroup = { id: string; title: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    skills: [
      { name: 'Python', abbr: 'Py', color: '#3d6c9e', logo: '/logos/python.svg' },
      { name: 'Java', abbr: 'Ja', color: '#c4693f', logo: '/logos/java.svg' },
      { name: 'C (basic)', abbr: 'C', color: '#34447f', logo: '/logos/c.svg' },
    ],
  },
  {
    id: 'projects',
    title: 'Used in projects',
    skills: [
      { name: 'React', abbr: 'Re', color: '#3b8ea5', logo: '/logos/react.svg' },
      { name: 'FastAPI', abbr: 'FA', color: '#2e8577', logo: '/logos/fastapi.svg' },
      { name: 'Gemini API', abbr: 'Ge', color: '#7d6fa3', logo: '/logos/googlegemini.svg' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', abbr: 'Pg', color: '#456a8c', logo: '/logos/postgresql.svg' },
      { name: 'SQL (learning)', abbr: 'SQ', color: '#c4787c' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    skills: [
      { name: 'DSA', abbr: 'DS', color: '#34447f' },
      { name: 'AI/ML', abbr: 'AI', color: '#0e0d0e' },
    ],
  },
]
