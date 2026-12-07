import { LIVE_SITE } from './siteData'

// Headings mix bold and light text: a plain string is bold, { light: '...' } is light.
const IMG = '/img/skill-development'
const page = (file) => `${LIVE_SITE}/${file}`

export const intro =
  'The 21st century job market demands a skill set that includes collaboration, critical thinking, creativity and citizenship. The traditional education system often fails to inculcate these qualities, but many schools and NGOs are realizing the importance of going beyond the conventional. 10Xgood tells the inspiring stories of economically empowerment through innovative skill development programs.'

export const articles = [
  {
    title: [{ light: 'Education and Competence Development: ' }, 'Investing in the Future'],
    text: 'Promoting equal opportunities and removing barriers are crucial steps in making the benefits of education and competence development accessible to all.',
    href: page('Education-and-Competence-Development-Investing-in-the-Future.html'),
    image: `${IMG}/investing-in-the-future.jpg`,
    alt: 'Education and Competence Development',
  },
  {
    title: 'Bridging the Skill Gap to Build Future Readiness',
    text: 'Magic Bus India Foundation aims to equip youth with the skills and knowledge they need to adapt and succeed in the evolving job market.',
    href: page('Bridging-the-Skill-Gap-top-Build-Future-Readiness.html'),
    image: `${IMG}/bridging-skill-gap.jpg`,
    alt: 'Bridging the Skill Gap',
  },
  {
    title: 'Rural Revolution',
    text: 'HDFC Bank Parivartan, the bank’s flagship CSR programme, has transformed more than 9.8 crore lives in over a million households across the country',
    href: page('Rural-Revolution.html'),
    image: `${IMG}/rural-revolution.jpg`,
    alt: 'HDFC Bank Parivartan Rural Revolution',
  },
  {
    title: 'Madhya Pradesh Tribal Affairs partners with Magic Bus for ‘Saksham’ life skills in schools',
    text: 'Over one million adolescents in Madhya Pradesh government schools to receive Life Skills Education',
    href: page('mp-tribal-affairs.html'),
    image: `${IMG}/mp-tribal-affairs-magic-bus.webp`,
    alt: 'Department of Tribal Affairs, Govt of Madhya Pradesh, signs MoU with Magic Bus India Foundation',
  },
]
