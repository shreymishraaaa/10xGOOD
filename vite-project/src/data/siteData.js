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

// Six ways 10X Good helps readers and contributors. `color` is an SDG colour
// used as each card's accent.
export const pathways = [
  { title: 'Join the conversations on SDGs', text: 'Engage with educators, policymakers and changemakers shaping the 2030 agenda.', icon: 'fa-comments', color: '#e5243b' },
  { title: 'Highlight your accomplishments', text: 'Showcase the work your school, organisation or community is proudest of.', icon: 'fa-trophy', color: '#fd9d24' },
  { title: 'Demonstrate your impact', text: 'Turn outcomes into evidence-backed stories that readers trust and remember.', icon: 'fa-line-chart', color: '#4c9f38' },
  { title: 'Position yourself as a leader', text: 'Share ideas and perspectives that set the direction for others to follow.', icon: 'fa-flag', color: '#26bde2' },
  { title: 'Amplify your reach', text: 'Put your story in front of 70,000+ readers across 53 countries.', icon: 'fa-bullhorn', color: '#dd1367' },
  { title: 'Expand your network', text: 'Connect with peers and partners working towards the same goals.', icon: 'fa-users', color: '#00689d' },
]

// Readership figures shown as animated counters under Pathways.
export const readership = [
  { value: 70000, suffix: '+', label: 'Readers', icon: 'fa-users', color: '#fcc30b' },
  { value: 53, label: 'Countries', icon: 'fa-globe', color: '#26bde2' },
  { value: 26, label: 'States of India', icon: 'fa-map-marker', color: '#56c02b' },
]

// Focus areas on the home page. `color` is an SDG colour for the card accent.
export const themes = [
  {
    title: 'Literacy & Education',
    to: '/literacy-and-education',
    image: '/img/bg/literacy-education.jpg',
    icon: 'fa-book',
    color: '#c5192d',
    items: [
      'Foundational Literacy & Numeracy',
      'Quality of Education',
      'Social-Emotional-Mental Wellbeing',
      'Inclusive Education',
    ],
  },
  {
    title: 'Skill Development & Employability',
    to: '/skill-development-and-employability',
    image: '/img/bg/skill-development.jpg',
    icon: 'fa-briefcase',
    color: '#fd6925',
    items: ['Advancing Women', 'Financial & Computer Literacies', 'Ed Tech solutions', 'Vocational training'],
  },
  {
    title: 'Training & Empowerment',
    to: '/training-empowerment',
    image: '/img/bg/training-empowerment.jpg',
    icon: 'fa-graduation-cap',
    color: '#0a97d9',
    items: ['School principals & teachers', 'Trainers', 'Government staff', 'Policymakers'],
  },
  {
    title: 'Climate & Environment',
    to: '/climate-environment',
    image: '/img/bg/climate-environment.jpg',
    icon: 'fa-leaf',
    color: '#3f7e44',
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
