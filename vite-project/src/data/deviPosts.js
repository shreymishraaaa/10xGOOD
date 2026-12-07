// DEVI posts, newest first. Each post gets a page at /devi/<slug>.
//
// TODO: these three are PLACEHOLDERS copied from the live site (which also shows lorem ipsum).
// Replace them with real posts before launch. A post looks like:
//
//   {
//     slug: 'url-friendly-name',         // unique; becomes /devi/url-friendly-name
//     title: 'Post title',
//     category: 'Literacy',              // shown as the green badge
//     date: '2024-10-15',                // optional, YYYY-MM-DD
//     image: '/img/devi/my-photo.jpg',   // put the file in public/img/devi/
//     excerpt: 'One or two sentences for the card.',
//     body: [                            // the article, block by block
//       { h2: 'A heading' },
//       { p: 'A paragraph.' },
//       { ul: ['A bullet', 'Another bullet'] },
//       { quote: 'A pull quote.', by: 'Who said it' },
//     ],
//   }

const PLACEHOLDER_BODY = [
  { h2: 'Heading One' },
  {
    p: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit nesciunt deserunt beatae corporis totam corrupti esse consequuntur officia nam. Tenetur fugit accusamus, illum dolorem culpa eius. Dolore sequi at est!',
  },
  {
    p: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ea fugit asperiores! Incidunt doloremque numquam maxime consequatur dolorum laudantium at, ut earum quaerat nihil, officiis natus fuga! Numquam suscipit dolorum velit sint excepturi consequatur tempore laborum, asperiores aliquam reprehenderit cumque praesentium! Ad repellendus nihil necessitatibus quis cumque vel minima voluptates aperiam hic eaque! Accusamus magnam porro, dolorum fuga minima voluptatibus? Eligendi, non. Libero, ducimus? Officia quibusdam eaque necessitatibus doloribus repudiandae architecto tempore asperiores aliquam, unde ab beatae aspernatur explicabo id.',
  },
  { h2: 'Heading Two' },
  {
    p: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, non nisi recusandae ullam debitis ipsum autem repellendus cum dolor illo id asperiores maxime molestias numquam quisquam eum commodi, ea accusamus molestiae ad deserunt. Ducimus expedita, blanditiis consectetur pariatur dolores ex.',
  },
  {
    ul: [
      'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum blanditiis tempora dignissimos, ullam fugiat odit.',
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, itaque.',
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium, natus. Hic blanditiis esse rerum praesentium natus neque ea! Numquam, eligendi?',
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, assumenda!',
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero ipsa at saepe atque debitis dolores consequatur voluptates?',
    ],
  },
  { quote: "Age is an issue of mind over matter. If you don't mind, it doesn't matter.", by: 'Mark Twain' },
  { h2: 'Conclusion' },
  {
    p: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus nulla saepe perspiciatis, exercitationem beatae nobis, omnis ipsam, molestias numquam dolorum labore veritatis aperiam temporibus at magni est illum rem. Quia, at est eius aperiam harum nobis! Eligendi cupiditate earum suscipit. Consectetur voluptatum, hic ipsum laboriosam illo asperiores voluptate inventore maiores cumque nobis reiciendis, neque ratione modi eaque iusto repellendus nostrum?',
  },
]

const PLACEHOLDER_EXCERPT =
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque laudantium, dignissimos id laboriosam itaque cumque sit exercitationem rem maxime? Commodi saepe totam blanditiis repudiandae aspernatur.'

export const deviPosts = [1, 2, 3].map((n) => ({
  slug: `sample-post-${n}`,
  title: 'The Change Education Needs',
  category: 'My Category',
  date: null,
  image: '/img/who-we-are.webp',
  excerpt: PLACEHOLDER_EXCERPT,
  body: PLACEHOLDER_BODY,
}))

export const findPost = (slug) => deviPosts.find((p) => p.slug === slug)

// Rough reading time from the body text (200 words a minute).
export function readingTime(post) {
  const text = post.body
    .map((b) => b.p ?? b.h2 ?? b.quote ?? (b.ul ? b.ul.join(' ') : ''))
    .join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}

export function formatDate(iso) {
  return iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : null
}
