// All copy and links for the home page live here, so content edits don't touch components.
// Links starting with '/' are routes in this app; pages not yet converted point at the live site.
import { editionPath, editions, LATEST_EDITION } from './editions'

export const LIVE_SITE = 'https://10xgood.org'

export const LATEST_MAGAZINE_URL = editionPath(LATEST_EDITION.slug)

export const socialLinks = [
  { icon: 'fa-facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { icon: 'fa-twitter', label: 'Twitter', href: 'https://twitter.com/' },
  { icon: 'fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { icon: 'fa-youtube-play', label: 'YouTube', href: 'https://www.youtube.com/' },
]

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'D-Talks', href: '/d-talks' },
  {
    label: 'Focus Areas',
    children: [
      { label: 'Literacy & Education', href: '/literacy-and-education' },
      { label: 'Skill Development & Employability', href: '/skill-development-and-employability' },
      { label: 'Training & Empowerment', href: '/training-empowerment' },
      { label: 'Climate & Environment', href: '/climate-environment' },
    ],
  },
  { label: 'GETI Talks', href: '/geti-talks' },
  {
    label: 'Edition',
    children: [
      ...editions.map(({ label, slug }) => ({ label, href: editionPath(slug) })),
      { label: 'All editions', href: '/editions' },
    ],
  },
  { label: 'Devi', href: '/devi' },
]

export const SUBSCRIBE_URL = `${LIVE_SITE}/subscribe-now.aspx`

export const pathways = [
  { text: 'Join the conversations on SDGs', icon: 'fa-comments', delay: 0 },
  { text: 'Highlight your accomplishments', icon: 'fa-trophy', delay: 100 },
  { text: 'Demonstrate your impact', icon: 'fa-line-chart', delay: 200 },
  { text: 'Position yourself as a leader', icon: 'fa-flag', delay: 300 },
  { text: 'Amplify your reach', icon: 'fa-bullhorn', delay: 400 },
  { text: 'Expand your network', icon: 'fa-users', delay: 500 },
]

// Readership figures shown as animated counters under Pathways.
export const readership = [
  { value: 70000, suffix: '+', label: 'Readers' },
  { value: 53, label: 'Countries' },
  { value: 26, label: 'States of India' },
]

export const themes = [
  {
    title: 'Literacy & Education',
    items: [
      'Foundational Literacy & Numeracy',
      'Quality of Education',
      'Social-Emotional-Mental Wellbeing',
      'Inclusive Education',
    ],
  },
  {
    title: 'Skill Development & Employability',
    items: ['Advancing Women', 'Financial & Computer Literacies', 'Ed Tech solutions', 'Vocational training'],
  },
  {
    title: 'Training & Empowerment',
    items: ['School principals & teachers', 'Trainers', 'Government staff', 'Policymakers'],
  },
  {
    title: 'Climate & Environment',
    items: [
      'Literacy for Climate Change',
      'Digitization',
      'Sustainability education',
      'World Citizenship & global awareness',
    ],
  },
]

// TODO: set each href to the publication's PDF or page; the link is hidden until then.
export const publications = [
  { img: '/img/moot-report.webp', alt: 'Moot Report', href: null },
  { img: '/img/45-days-fln-challenge.webp', alt: '45 Days to FLN Challenge', href: null },
  { img: '/img/people-movement-literacy.webp', alt: 'People Movement for Literacy', href: null },
  { img: '/img/india-systemic-change.webp', alt: 'India Systemic Change', href: null },
]

export const contact = {
  phone: { display: '+91-740 840 6000', href: 'tel:+917408406000' },
  address: '12 Station Road, Lucknow 226001, UP INDIA',
  email: 'info@10xgood.org',
}

// Footer legal links. TODO: add the real URLs; a link without an href is hidden.
export const policyLinks = [
  { label: 'Privacy Policy', href: null },
  { label: 'Refund & Cancellation Policy', href: null },
]

export const ORG_NAME = 'Devi Sansthan'
export const TAGLINE =
  'A monthly digital magazine recognising and sharing the work of organisations worldwide that advance the UN Sustainable Development Goals.'
