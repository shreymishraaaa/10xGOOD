import { LIVE_SITE } from './siteData'

// Headings mix bold and light text: a plain string is bold, { light: '...' } is light.
// `text` may be a string or an array of paragraphs.
const IMG = '/img/climate'
const page = (file) => `${LIVE_SITE}/${file}`

export const intro =
  'Climate change is one of the defining challenges of the 21st century. Yet policymakers and corporations have been slow to decarbonise, as polluting industries continue to put profits over people and planet. 10xgood highlights inspiring sustainability initiatives, from student-led campaigns to system-wide reforms.'

export const articles = [
  {
    title: ['70,000+ ', { light: 'trees in 1 hour' }],
    text: 'Over 10,000 participants from Tata Chemicals Limited, Rallis India Limited, local communities, and authorities joined forces with enthusiasm to make the planet greener.',
    href: page('70000-trees-in-1-hour.html'),
    image: `${IMG}/trees-in-1-hour.jpg`,
    alt: '70,000+ trees planted in 1 hour',
  },
  {
    title: [{ light: 'Building a ' }, 'Greener Future'],
    text: [
      'ICICI Foundation’s Parali Management Initiative is driving positive change, reducing pollution, and empowering farming communities for a more sustainable and thriving planet.',
      '“We only have one planet, and we belong to it.” It is our responsibility to make it sustainable, for us and the future generations!',
    ],
    href: page('Building-a-Greener-Future.html'),
    image: `${IMG}/greener-future.jpg`,
    alt: 'ICICI Foundation Parali Management Initiative',
  },
  {
    title: [
      { light: 'How ' },
      'Swades Foundation’s water efforts ',
      { light: 'are impacting lives in ' },
      'rural Maharashtra',
    ],
    text: 'Our experience over the last decade has made us realise the interconnectedness of the various verticals and the cascading impact that an effective water programme can bring about.',
    href: page('How-Swades-Foundation’s-water-efforts-are-impacting-lives-in-rural-Maharashtra.html'),
    image: `${IMG}/swades-water.jpg`,
    alt: 'Swades Foundation water programme in rural Maharashtra',
  },
  {
    title: [
      'Signify brightens Majuli Island, ',
      { light: 'benefiting ' },
      '32,000+ lives ',
      { light: 'with ' },
      'solar lights',
    ],
    text: 'Signify worked closely with ESAF to install 100 solar-powered streetlights to make the streets safer for the citizens after dark.',
    href: page('Signify-brightens-Majuli-Island-benefiting-32000-lives-with-solar-lights.html'),
    image: `${IMG}/signify-majuli.jpg`,
    alt: 'Solar streetlights on Majuli Island',
  },
]

export const stewards = {
  title: 'Where Students Learn to be Stewards of the Planet',
  text: 'Lusitania Primary School believes that every student has a responsibility to protect the environment and promote sustainable development',
  byline: 'By Dr. Patricia Gonde',
  images: [1, 2, 3].map((n) => ({ src: `${IMG}/stewards-${n}.jpg`, alt: `Lusitania Primary School students ${n}` })),
  href: page('Where-Students-Learn-to-be-Stewards-of-the-Planet.html'),
  background: `${IMG}/stewards-bg.jpg`,
}

export const cms = {
  title: 'Leading the Way in Education for Sustainable Development',
  text: 'CMS has embarked on a diverse range of achievable projects to fulfill the United Nations’ 17 Sustainable Development Goals (SDGs) outlined in the 2030 agenda.',
  href: page('Leading-the-Way-in-Education-for-Sustainable-Development.html'),
  photos: [`${IMG}/cms-1.jpg`, `${IMG}/cms-2.jpg`, `${IMG}/cms-3.jpg`],
}

export const sustainability = [
  {
    title: 'Sustainability and Digitization - the Double Transformation',
    text: 'The sustainability transformation is fundamentally changing our economy and society. The impact is even greater than with digitization, writes Prof. Dr. Anabel Ternès.',
    href: page('Sustainability-and-Digitization-the-Double-Transformation.html'),
    image: `${IMG}/sustainability-digitization.jpg`,
    alt: 'Sustainability and Digitization',
  },
  {
    title: 'Sustainability is Everyone’s Responsibility; the Moment to Act has Arrived',
    text: 'As individuals, we can make a difference through sustainable living choices such as minimalism, checking for biodegradable products, using shared transportation, opting for natural materials, and recycling.',
    href: page('Sustainability-is-Everyone’s-Responsibility-the-Moment-to-Act-has-Arrived.html'),
    image: `${IMG}/sustainability-responsibility.jpg`,
    alt: 'Sustainability is Everyone’s Responsibility',
  },
]

export const moreArticles = [
  {
    title: 'Realising the Vision of a Nutrition Secure State',
    text: "Solidaridad's Good Farming - Good Food (GFGF) initiative in Madhya Pradesh is putting food and nutritional security at the heart of farming",
    href: page('secure-nutrition.html'),
    image: `${IMG}/nutrition-secure-state.webp`,
    alt: 'Good Farming - Good Food initiative',
  },
  {
    title: 'Shining a Light on Rural Development',
    text: 'Signify launches Ratri Chaupal CSR program to create safer spaces for rural women',
    href: page('light-on-rural-development.html'),
    image: `${IMG}/shining-light.webp`,
    alt: 'Signify Ratri Chaupal programme',
  },
]
