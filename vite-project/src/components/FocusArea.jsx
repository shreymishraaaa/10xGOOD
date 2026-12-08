// Building blocks shared by the Focus Area pages (Literacy & Education, Skill Development, ...).
import { useEffect, useState } from 'react'
import { Button, Carousel, Col, Container, Image, Row } from 'react-bootstrap'

// Renders a heading made of bold strings and { light } parts.
export function MixedTitle({ parts }) {
  const list = Array.isArray(parts) ? parts : [parts]
  return list.map((part, i) =>
    typeof part === 'string' ? part : <span key={i} className="light">{part.light}</span>,
  )
}

// `text` may be one paragraph or an array of paragraphs.
export function Paragraphs({ text }) {
  return (Array.isArray(text) ? text : [text]).map((p) => <p key={p}>{p}</p>)
}

export function IntroQuote({ children }) {
  return <blockquote className="intro-quote">{children}</blockquote>
}

export function ExploreButton({ href, children = 'Explore More', ...rest }) {
  return (
    <div className="button-wrap">
      <Button href={href} className="primary-btn btn-arrow" {...rest}>
        {children} <i className="fa fa-arrow-right" aria-hidden="true" />
      </Button>
    </div>
  )
}

// Dark, blurred photo band with a centered intro, a row of images and an outline button.
// shape="circle": round images with a yellow offset ring; shape="rounded": rounded rectangles.
export function PhotoBand({
  title,
  text,
  byline,
  images,
  href,
  background,
  shape = 'circle',
  buttonLabel = 'explore now',
}) {
  const colProps = shape === 'circle' ? { md: 4 } : { xs: 6, md: 3 }
  return (
    <section className={`photo-band ${shape}`} style={{ '--section-bg': `url("${background}")` }}>
      <Container>
        <h2 className="fourth-heading text-center">{title}</h2>
        <p className="text-center">{text}</p>
        {byline && <em className="d-block text-center byline">- {byline}</em>}
        <Row>
          {images.map(({ src, alt = '' }, i) => (
            <Col key={src} {...colProps} data-aos="zoom-in" data-aos-duration="800" data-aos-delay={i * 150}>
              <div className="img-card">
                <img src={src} alt={alt} loading="lazy" />
              </div>
            </Col>
          ))}
        </Row>
        <div className="text-center">
          <Button href={href} className="primary-btn bg-transparent">
            {buttonLabel}
          </Button>
        </div>
      </Container>
    </section>
  )
}

// Text + image row; `reverse` puts the image on the left at md and up.
export function FeatureRow({ title, text, href, image, alt = '', reverse = false }) {
  return (
    <Row className={`align-items-center feature-row${reverse ? ' reverse' : ''}`}>
      <Col md={6}>
        <div className="magazine-content">
          <h2 className="fourth-heading">
            <MixedTitle parts={title} />
          </h2>
          <Paragraphs text={text} />
          <ExploreButton href={href} />
        </div>
      </Col>
      <Col md={6} data-aos="fade-up" data-aos-duration="1000">
        <div className="img-wrap">
          <Image src={image} alt={alt} fluid loading="lazy" />
        </div>
      </Col>
    </Row>
  )
}

// Text on the left, three overlapping photos on the right (a tidy grid below 1200px).
export function PhotoComposition({ title, text, href, photos }) {
  return (
    <section className="composition-section">
      <Container>
        <Row>
          <Col md={6}>
            <h2 className="fourth-heading">{title}</h2>
            <Paragraphs text={text} />
            <ExploreButton href={href} />
          </Col>
          <Col md={6}>
            <div className="composition">
              {photos.map((src, i) => (
                <img key={src} src={src} alt={`Photo ${i + 1}`} className={`photo-p${i + 1}`} loading="lazy" />
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

// Mint band with stories side by side, each under a small round photo.
export function RoundPhotoStories({ stories }) {
  return (
    <section className="digiquity round-photo-stories">
      <Container>
        <Row className="gy-5 gx-5">
          {stories.map(({ title, text, href, image, alt = '' }) => (
            <Col md={6} key={href} data-aos="fade-up" data-aos-duration="1000">
              <div className="sustain-img">
                <img src={image} alt={alt} loading="lazy" />
              </div>
              <h2 className="fourth-heading">{title}</h2>
              <Paragraphs text={text} />
              <ExploreButton href={href} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

// Cards per view by width, matching the original carousel: 1 / 2 (≥600px) / 3 (≥1200px).
function usePerView() {
  const get = () => (window.innerWidth >= 1200 ? 3 : window.innerWidth >= 600 ? 2 : 1)
  const [perView, setPerView] = useState(get)
  useEffect(() => {
    const onResize = () => setPerView(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return perView
}

function StoryCard({ tag, title, text, href, image }) {
  return (
    <div className="eventsection">
      <div className="eventsectionimg">
        <img src={image} alt="" loading="lazy" />
      </div>
      <div className="eventsection-contents">
        <h6>{tag}</h6>
        <h2 className="fourth-heading">{title}</h2>
        <p>
          {text}{' '}
          <a href={href} target="_blank" rel="noreferrer">
            learn more
          </a>
        </p>
      </div>
    </div>
  )
}

// Loops one card at a time, like the original Owl carousel: slide i shows stories i, i+1, ... (wrapping).
export function StoryCarousel({ stories }) {
  const perView = Math.min(usePerView(), stories.length)
  const slides = stories.length > perView ? stories.length : 1

  return (
    <Carousel
      className="story-carousel"
      interval={7000}
      indicators={false}
      controls={slides > 1}
      prevIcon={<i className="fa fa-angle-left" aria-hidden="true" />}
      nextIcon={<i className="fa fa-angle-right" aria-hidden="true" />}
      prevLabel="Previous stories"
      nextLabel="Next stories"
    >
      {Array.from({ length: slides }, (_, start) => (
        <Carousel.Item key={start}>
          <Row className="g-4">
            {Array.from({ length: perView }, (_, k) => {
              const story = stories[(start + k) % stories.length]
              return (
                <Col key={story.title} xs={12 / perView}>
                  <StoryCard {...story} />
                </Col>
              )
            })}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}
