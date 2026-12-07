import { Col, Container, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { ExploreButton, FeatureRow, IntroQuote, PhotoBand, PhotoComposition, StoryCarousel } from '../components/FocusArea'
import { articles, digiquity, encounter, fastTracking, intro, stories } from '../data/literacyEducation'
import usePageTitle from '../hooks/usePageTitle'

export default function LiteracyEducation() {
  usePageTitle('Literacy & Education | 10X Good')

  return (
    <>
      <PageBanner title="Literacy & Education" image="/img/bg/literacy-education.jpg" />

      <section className="literacy-section">
        <Container>
          <IntroQuote>{intro}</IntroQuote>
          {articles.map((article, i) => (
            <FeatureRow key={article.href} {...article} reverse={i % 2 === 1} />
          ))}
        </Container>
      </section>

      <PhotoBand {...fastTracking} shape="circle" />

      <PhotoComposition {...encounter} />

      <section className="digiquity">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <div className="img-wrap">
                <img src={digiquity.image} alt="DIGIQUITY" className="img-fluid" loading="lazy" />
              </div>
            </Col>
            <Col md={6}>
              <h2 className="fourth-heading">{digiquity.title}</h2>
              <p>{digiquity.text}</p>
              <ExploreButton href={digiquity.href} />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="sdg-4">
        <Container>
          <StoryCarousel stories={stories} />
        </Container>
      </section>
    </>
  )
}
