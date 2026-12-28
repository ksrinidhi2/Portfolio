/** Skill groups from your resume. Only skills you have listed appear here. */
export type Skill = { name: string; abbr: string; color: string }
export type SkillGroup = { id: string; title: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    skills: [
      { name: 'Python', abbr: 'Py', color: '#3d6c9e' },
      { name: 'Java', abbr: 'Ja', color: '#c4693f' },
      { name: 'C (basic)', abbr: 'C', color: '#34447f' },
    ],
  },
  {
    id: 'projects',
    title: 'Used in projects',
    skills: [
      { name: 'React', abbr: 'Re', color: '#3b8ea5' },
      { name: 'FastAPI', abbr: 'FA', color: '#2e8577' },
      { name: 'Gemini API', abbr: 'Ge', color: '#7d6fa3' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', abbr: 'Pg', color: '#456a8c' },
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
