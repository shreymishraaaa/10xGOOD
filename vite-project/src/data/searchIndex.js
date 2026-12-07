// Everything the header search can find, built from the same data the pages render,
// so new articles, editions and posts become searchable automatically.
import * as climate from './climateEnvironment'
import { dTalks } from './dTalks'
import { deviPosts } from './deviPosts'
import { editionPath, editions } from './editions'
import * as literacy from './literacyEducation'
import * as skill from './skillDevelopment'
import { themes } from './siteData'
import * as training from './trainingEmpowerment'

// Mixed headings ('Bold', { light: 'light' }) → plain text.
const plain = (value) =>
  Array.isArray(value) ? value.map((part) => (typeof part === 'string' ? part : part.light)).join('') : value ?? ''

const pages = [
  {
    title: '10X Good – Because Good Deserves to Grow',
    path: '/',
    text: 'A monthly digital publication on the UN Sustainable Development Goals (SDGs). Pathways, current themes, other publications and contact.',
  },
  {
    title: 'About Us',
    path: '/about',
    text: 'About 10X Good and Devi Sansthan, our mission and the people behind the magazine.',
  },
  {
    title: 'D-Talks',
    path: '/d-talks',
    text: 'Video talks with changemakers on education, literacy and empowerment.',
  },
  { title: 'GETI Talks', path: '/geti-talks', text: 'Global Education & Training Institute talks. Register to join.' },
  { title: 'All magazine editions', path: '/editions', text: 'Read every issue of the 10X Good digital magazine online.' },
  { title: 'Devi Posts', path: '/devi', text: 'Articles and stories from the Devi blog.' },
]

const focusAreas = [
  { title: 'Literacy & Education', path: '/literacy-and-education', data: literacy },
  { title: 'Skill Development & Employability', path: '/skill-development-and-employability', data: skill },
  { title: 'Training & Empowerment', path: '/training-empowerment', data: training },
  { title: 'Climate & Environment', path: '/climate-environment', data: climate },
]

// Article-like entries (anything with a title and a link) found in a focus area's data.
function articlesIn(data, area) {
  const found = []
  const visit = (value) => {
    if (Array.isArray(value)) return value.forEach(visit)
    if (!value || typeof value !== 'object') return
    if (value.title && value.href) {
      found.push({
        title: plain(value.title),
        href: value.href,
        text: [value.text].flat().join(' '),
        section: area.title,
      })
    }
    Object.values(value).forEach((child) => typeof child === 'object' && visit(child))
  }
  Object.values(data).forEach(visit)
  return found
}

export const searchIndex = [
  ...pages.map((p) => ({ ...p, href: p.path, section: 'Page' })),
  ...focusAreas.map((area) => ({
    title: area.title,
    href: area.path,
    section: 'Focus area',
    text: [area.data.intro, themes.find((t) => t.title === area.title)?.items.join(', ')].join(' '),
  })),
  ...focusAreas.flatMap((area) => articlesIn(area.data, area)),
  ...dTalks.map((t) => ({ title: t.title, href: '/d-talks', section: 'D-Talks video', text: t.description })),
  ...editions.map((e) => ({
    title: `10X Good Magazine – ${e.label}`,
    href: editionPath(e.slug),
    section: 'Magazine edition',
    text: `${e.label} issue, ${e.pages} pages`,
  })),
  ...deviPosts.map((p) => ({ title: p.title, href: `/devi/${p.slug}`, section: 'Devi post', text: p.excerpt })),
].filter((entry, i, all) => all.findIndex((e) => e.href === entry.href && e.title === entry.title) === i)

// Every word of the query must appear; title matches rank above text matches.
export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return searchIndex
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const haystack = `${title} ${entry.section.toLowerCase()} ${entry.text.toLowerCase()}`
      if (!words.every((w) => haystack.includes(w))) return null
      const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0)
      return { ...entry, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
}
