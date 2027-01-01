/** Your name and links. Change these values to update the whole site. */
export const site = {
  name: 'Srinidhi Karanam',
  title: 'Aspiring Software Developer — Building with AI',
  intro: 'Turning ideas into interactive, intelligent and meaningful experiences.',
  email: 'ksrinidhi248@gmail.com',
  github: 'https://github.com/ksrinidhi2',
  linkedin: 'https://www.linkedin.com/in/srinidhi-karanam-203b7936a/',
  /** Resume PDF in public/. Replace the file to update it. */
  resume: '/resume.pdf',
  /**
   * About-section portrait. To replace it, copy a new file into public/images/
   * with the same name (about-portrait.png), or change this path.
   */
  aboutPortrait: '/images/about-portrait.png',
  /** Portrait on the ID card face: the colour illustration with the plant cropped out. */
  idPortrait: '/images/id-portrait.png',
  /** Optional cover illustration, e.g. '/images/cover.png'. Leave empty for the placeholder. */
  coverIllustration: '',
}

export type SectionId = 'home' | 'about' | 'projects' | 'skills' | 'contact'

export const navItems: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
