// Magazine issues, newest first. Page images are served from the live site
// (about 170 MB in all, too large to keep in this repo):
//   pages:      {MAGAZINE_BASE}/{slug}/files/mobile/{n}.jpg
//   thumbnails: {MAGAZINE_BASE}/{slug}/files/thumb/{n}.jpg
// To add an issue, upload its flipbook export to /magazine/<slug>/ on the site and add an entry here.
export const MAGAZINE_BASE = 'https://10xgood.org/magazine'

export const editions = [
  { slug: 'oct2024', label: 'October 2024', pages: 36 },
  { slug: 'may2024', label: 'May 2024', pages: 34 },
  { slug: 'april2024', label: 'April 2024', pages: 30 },
  { slug: 'february2024', label: 'February 2024', pages: 36 },
  { slug: 'june2023', label: 'June 2023', pages: 64 },
  { slug: 'july2023', label: 'July 2023', pages: 58 },
  { slug: 'august2023', label: 'August 2023', pages: 52 },
  { slug: 'sept2023', label: 'September 2023', pages: 44 },
]

// Every issue uses A4-portrait pages (1200 × 1697).
export const PAGE_ASPECT = 1200 / 1697

export const LATEST_EDITION = editions[0]

export const editionPath = (slug, page) => `/magazine/${slug}${page && page > 1 ? `?page=${page}` : ''}`
export const pageImage = (slug, n) => `${MAGAZINE_BASE}/${slug}/files/mobile/${n}.jpg`
export const thumbImage = (slug, n) => `${MAGAZINE_BASE}/${slug}/files/thumb/${n}.jpg`
export const findEdition = (slug) => editions.find((e) => e.slug === slug)
