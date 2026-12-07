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
  { text: 'Join the conversations on SDGs', delay: 1000 },
  { text: 'Highlight your accomplishments', delay: 400 },
  { text: 'Demonstrate your impact', delay: 600 },
  { text: 'Position yourself as a leader', delay: 800 },
  { text: 'Amplify your reach', delay: 200 },
  { text: 'Expand your network', delay: 1200 },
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

export const publications = [
  { img: '/img/moot-report.jpg', alt: 'Moot Report', href: '#' },
  { img: '/img/45-days-fln-challenge.jpg', alt: '45 Days to FLN Challenge', href: '#' },
  { img: '/img/people-movement-literacy.jpg', alt: 'People Movement for Literacy', href: '#' },
  { img: '/img/india-systemic-change.jpg', alt: 'India Systemic Change', href: '#' },
]

export const contact = {
  phone: { display: '+91-740 840 6000', href: 'tel:+917408406000' },
  address: '12 Station Road, Lucknow 226001, UP INDIA',
  email: 'info@10xgood.org',
}
