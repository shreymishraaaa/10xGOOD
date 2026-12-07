import { LIVE_SITE } from './siteData'

// Headings mix bold and light text: a plain string is bold, { light: '...' } is light.
const IMG = '/img/training'
const page = (file) => `${LIVE_SITE}/${file}`

export const intro =
  'Teachers are the backbone of the education system, yet traditional teacher training programs have often been ineffective in inspiring the changes we need. 10Xgood highlights training programs which think out of the box to empower teachers, principals, government officials and policymakers with the insights and tools to build a better education for all.'

export const articles = [
  {
    title: [{ light: 'Maldivian teachers embark on ' }, 'transformative ALfA training in India'],
    text: 'Guided by the “Accelerated Learning for All” (ALfA) pedagogy, the program seeks to enhance teaching practices and improve learning outcomes for students across the Maldives.',
    href: page('Maldivian-teachers-embark-on-transformative-ALfA-training-in-India.html'),
    image: `${IMG}/maldivian-teachers.jpg`,
    alt: 'Maldivian teachers at ALfA training in India',
  },
  {
    title: 'Yuva Yoddha: Igniting Youth for Positive Change',
    text: 'Young minds emerge as a powerful force for positive change, redefining problem-solving with passion, innovation, and collaboration.',
    href: page('Yuva-Yoddha-Igniting-Youth-for-Positive-Change.html'),
    image: `${IMG}/yuva-yoddha.jpg`,
    alt: 'Yuva Yoddha',
  },
]

export const teacherApp = {
  title: 'Empowering educators to Succeed in Digital Age',
  text: 'Bharti Foundation’s unique platform ‘TheTeacherApp’ empowers educators to learn and grow together, making a significant stride in the evolving education landscape.',
  images: [1, 2, 3, 4].map((n) => ({ src: `${IMG}/teacher-app-${n}.jpg`, alt: `TheTeacherApp screen ${n}` })),
  href: page('Empowering-educators-to-Succeed-in-Digital-Age.html'),
  background: `${IMG}/empower-bg.jpg`,
}

export const miycn = {
  title: 'Integration of MIYCN & Birth Spacing to Maximise Opportunities',
  text: 'Integration of birth spacing family planning services in nutrition programming, an important public health intervention, is often overlooked.',
  href: page('Integration-of-MIYCN-and-Birth-Spacing-to-Maximise-Opportunities.html'),
  image: `${IMG}/miycn-birth-spacing.jpg`,
  alt: 'Integration of MIYCN and Birth Spacing',
}

export const pairedStories = [
  {
    title: "Equipping Jammu's Students with Life Skills",
    text: 'Bharti Foundation in collaboration with Directorate of School Education, Jammu extends its Life Skills Development Project to Government Middle Schools in the state',
    href: page('Equipping-Jammu-Students.html'),
    image: `${IMG}/equipping-jammu.webp`,
    alt: "Equipping Jammu's Students with Life Skills",
  },
  {
    title: 'Inspiring Change, One Initiative at a Time',
    text: "Avaada Foundation's diverse initiatives in education, health, and sustainability are empowering lives across India.",
    href: page('inspiring-change.html'),
    image: `${IMG}/inspiring-change.webp`,
    alt: 'Avaada Foundation initiatives',
  },
]
