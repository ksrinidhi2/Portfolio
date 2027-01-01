# Srinidhi Karanam: developer portfolio

A personal portfolio site built with React 19, Vite 8, TypeScript and plain CSS. Nearly everything you might want to change lives in a few files in `src/data/`, and the images live in `public/`.

## Run it locally

```bash
npm install
npm run dev        # starts the site at http://localhost:5173
npm run build      # type-checks and builds to dist/
npm run preview    # serves the built site locally
```

## What you can change, and where

| What | File | Notes |
| --- | --- | --- |
| Name, email, GitHub, LinkedIn, intro line | `src/data/site.ts` | Change the values and the whole site updates. |
| Resume download | `public/resume.pdf` | Replace the file with the same name. |
| About text, education, CGPA and Class XII scores, skills, interests | `src/data/about.ts` | Keep the wording to what you have confirmed. |
| Skill groups and logos | `src/data/skills.ts` | Only list skills you actually have. Logos go in `public/logos/`. |
| Projects (name, summary, tech, facts, links, screenshots) | `src/data/projects.ts` | One entry per project. |
| Project screenshots | `public/projects/` | Named in `projects.ts`. Missing files show a labelled placeholder. |
| About portrait | `public/images/about-portrait.png` | Or change `aboutPortrait` in `site.ts`. |
| ID card photo | `public/images/id-portrait.png` | Or change `idPortrait` in `site.ts`. |

## Site.ts: personal details

- `name`: shown on the hero, the ID card, and the page title.
- `title` and `intro`: the hero headline and line under it.
- `email`, `github`, `linkedin`: used by the Contact section and the pill links.
- `resume`: the path to the PDF, usually `/resume.pdf`.
- `aboutPortrait`: the illustration on the About page.
- `idPortrait`: the picture on the front of the ID card. Use a portrait-shaped image. The card crops it to fit.
- `coverIllustration`: optional. Leave it empty for the placeholder, or give a path such as `/images/cover.png`.

## About.ts: the About section

- `paragraph` and `tagline`: the two text blocks on the About page. The tagline is the underlined line.
- `education`: three lines: university, programme, and years.
- `scores`: the two figures that count up when the section scrolls into view. Each has a `label` and a `value`.
- `skills`: the chips listed under Skills on the About page.
- `interests`: the two lines on the back of the ID card and in the Interests column. Keep it to two short lines so the card back stays readable.

## Projects.ts: adding or editing a project

Each project is an object in the `projects` array:

```ts
{
  id: 'unilink',                       // used in the URL: #/work/unilink
  name: 'UniLink',
  meta: 'Team Lead • Completed',       // small line on the card
  tagline: 'Campus. Community. Connection.',
  liveUrl: 'https://example.com',      // optional: leave out if there is no live site
  repoUrl: 'https://github.com/you/repo', // optional
  layout: 'stack',                     // 'row' (side by side), 'stack' or 'phones'
  summary: 'One or two sentences about what it does.',
  tech: ['React', 'TypeScript'],
  facts: [{ label: 'My role', value: 'Frontend' }],
  screens: [
    { src: '/projects/myproject-1.png', alt: 'Home screen of My Project' },
  ],
}
```

- `id` must be unique. It becomes the project's page address.
- `layout` controls the screenshots on the project page. Use `phones` for mobile screenshots, `stack` for wide screens placed one above another, and `row` for side-by-side images.
- `facts` is a short grid under the summary, for example role, team, or event. Use three or fewer entries so the grid stays even.
- Leave `liveUrl` or `repoUrl` out if you don't have one. The button simply won't appear.
- Screenshots are shown in full, not cropped, so any size works.

## Skills.ts: skill groups

Each group has an `id`, a `title` and a list of `skills`. Each skill has:

- `name`: the label.
- `abbr`: two letters, shown only if there is no logo.
- `color`: the badge colour.
- `logo`: optional path to an official logo in `public/logos/`.

Only list skills you can stand behind. The Skills page is not a place for aspirations; use the "learning" label, as in `SQL (learning)`, where you're still building experience.

## The ID card

The hero ID card is its own component (`src/components/IdCard.tsx`) and uses:

- The front: `idPortrait` and `site.name`, which should fit on one line.
- The back: the two `interests` from `about.ts`.

You can drag the card, click or press Enter to flip it, and use the arrow keys to nudge it. Tune the swing and stretch in the constants at the top of `IdCard.tsx`.

## Decorations

The paper scraps, tape, doodles and sticky notes are placed with CSS in `src/styles/`. The Contact doodle and the About corner scrapbook are in `contact.css` and `about.css`. Change their positions there if you move content around.

## Content guidelines

- Use only achievements, projects, and skills you can verify. The CGPA and Class XII figures should match your official records.
- Describe a project's status accurately. Use "Completed" only for finished work, and describe applications or pending results as pending.
- Don't add team members' photos, logos or names without their permission.
- Credit shared or team-built projects accurately, with your role stated in `facts`.

## Deployment

The site is a static build. Run `npm run build` and serve the `dist/` folder from any static host, such as Vercel, Netlify or GitHub Pages.

## Project structure

```
src/
  components/   sections and UI pieces (Hero, About, Projects, Skills, Contact, IdCard)
  data/         your content: site.ts, about.ts, projects.ts, skills.ts
  styles/       CSS for each section
public/
  images/       portraits and ID card photo
  projects/     project screenshots
  logos/        skill logos
  resume.pdf    your resume
```
