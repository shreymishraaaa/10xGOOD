import { LIVE_SITE } from './siteData'

// Headings mix bold and light text: a plain string is bold, { light: '...' } is light.
const IMG = '/img/literacy'
const page = (file) => `${LIVE_SITE}/${file}`

export const intro =
  'The basic ability to read, write and do arithmetic – is the foundation of education. Yet hundreds of millions of children and adults around the world lack these crucial skills. 10Xgood is committed to showcasing innovative, scalable solutions to the literacy crisis; aiming to inspire schools, NGOs, governments and corporations to work together for literacy for all.'

export const articles = [
  {
    title: ['45-Day Literacy Revolution: ', { light: 'The Dramatic Impact of an Unconventional Pedagogy' }],
    text: 'This write-up investigates ALfA (Accelerated Learning for All), a groundbreaking literacy education method, contrasts it with traditional techniques, and emphasizes its capacity to enhance literacy results swiftly and efficiently.',
    href: page('45-day-literacy-revolution.html'),
    image: `${IMG}/45-day-revolution.jpg`,
    alt: '45-Day Literacy Revolution',
  },
  {
    title: [{ light: 'Community partnerships for ' }, 'school children’s nutrition challenges'],
    text: 'As children grow, they need adequate nutrition to develop cognitive skills. In a country like India where poverty levels are high there are many challenges associated with providing children with safe and affordable access to healthy meals.',
    href: page('community-partnership.html'),
    image: `${IMG}/community-nutrition.jpg`,
    alt: 'Community partnerships for school children’s nutrition',
  },
  {
    title: [{ light: 'Empowering ' }, 'Kenyan Youth ', { light: 'through ' }, 'Literacy and Numeracy'],
    text: 'This write-up investigates ALfA (Accelerated Learning for All), a groundbreaking literacy education method, contrasts it with traditional techniques, and emphasizes its capacity to enhance literacy results swiftly and efficiently.',
    href: page('kenyan-youth.html'),
    image: `${IMG}/kenya-youth.jpg`,
    alt: 'Empowering Kenyan Youth through Literacy and Numeracy',
  },
]

export const fastTracking = {
  title: 'Fast-Tracking Mother-tongue Literacy in the Age of AI & Climate Change',
  text: 'Accelerating foundational literacy is vital to empower individuals and communities to address urgent challenges such as AI and climate change.',
  images: [
    { src: `${IMG}/chief-justice-conf.webp`, alt: 'Chief Justices conference' },
    { src: `${IMG}/chat-gpt.webp`, alt: 'Literacy in the age of AI' },
    { src: `${IMG}/climate.jpg`, alt: 'Literacy and climate change' },
  ],
  href: page('Fast-Tracking-Mother-tongue-Literacy-in-the-Age-of-ai-climate-change.html'),
  background: `${IMG}/fast-tracking-bg.jpg`,
}

export const encounter = {
  title: 'Chance Encounter Can Change Lives',
  text: 'The journey towards universal literacy is not an easy one, but with innovative methods like ALfA and the collective efforts of passionate individuals and organizations, we can turn the tide and empower countless lives through the transformative power of literacy.',
  href: page('Chance-Encounter-Can-Change-Lives.html'),
  photos: [`${IMG}/encounter-1.jpg`, `${IMG}/encounter-2.jpg`, `${IMG}/encounter-3.jpg`],
}

export const digiquity = {
  title: 'DIGIQUITY Let’s talk access and quality',
  text: 'AIF’s flagship education programs design and execute innovative, techdriven solutions, to assist school children at risk of dropping out, being left behind or ending up in child labor.',
  href: page('Digiquity-Let’s-talk-access-and-quality.html'),
  image: `${IMG}/digiquity.jpg`,
}

export const stories = [
  {
    tag: 'Fulfilling SDG4 with ALfA',
    title: 'The Power of Literacy',
    text: 'Reading and writing are superpowers. They help people communicate, find jobs, and learn about the world. Numeracy, the ability to understand and work with numbers, is equally powerful.',
    href: page('sdg-4.html'),
    image: `${IMG}/sdg4.jpg`,
  },
  {
    tag: 'Interview',
    title: "Richard Nilsson's Call to Action",
    text: "Richard Nilsson, President of Adventure of Humanity, France, recently visited Lucknow, the capital of Uttar Pradesh, India's most populous state, to witness a groundbreaking pedagogy in Foundational Learning & Numeracy known as ALfA: Accelerating Learning for All.",
    href: page('richard-interview.html'),
    image: `${IMG}/richard-nilsson.jpg`,
  },
  {
    tag: 'Interview',
    title: 'Without a foundation in basic literacy and numeracy',
    text: 'World Climate School, a Norwegian non-profit organization, has partnered with DEVI Sansthan, renowned for its groundbreaking pedagogy ALfA (Accelerating Learning for All).',
    href: page('Without-a-foundation-in-basic-literacy-and-numeracy.html'),
    image: `${IMG}/numeracy-foundation.jpg`,
  },
  {
    tag: 'UNICEF',
    title: 'Building the food and nutrition literacy of school-age children',
    text: "More than 320,000 teachers, known as 'Health and Wellness Ambassadors', have been trained in about 175,000 schools nationwide.",
    href: page('unicef.html'),
    image: `${IMG}/unicef-nutrition.jpg`,
  },
  {
    tag: 'Anil Agarwal Foundation',
    title: "Nurturing India's Future",
    text: 'AAF through its flagship social impact project Nand Ghar, a collaborative project between Vedanta and the Government of India is contributing to eliminating hunger and malnutrition across the country.',
    href: page('aaf.html'),
    image: `${IMG}/nand-ghar.jpg`,
  },
]
