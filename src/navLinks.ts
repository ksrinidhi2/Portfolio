export type NavLink = {
  label: string
  id: string
  /** Set to true once you have built the section with this id. */
  ready: boolean
}

export const navLinks: NavLink[] = [
  { label: 'Home', id: 'home', ready: true },
  { label: 'About', id: 'about', ready: false },
  { label: 'Projects', id: 'projects', ready: false },
  { label: 'Skills', id: 'skills', ready: false },
  { label: 'Contact', id: 'contact', ready: false },
]