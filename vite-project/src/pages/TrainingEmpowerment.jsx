import { Col, Container, Image, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { ExploreButton, FeatureRow, IntroQuote, PhotoBand } from '../components/FocusArea'
import { articles, intro, miycn, pairedStories, teacherApp } from '../data/trainingEmpowerment'
import usePageTitle from '../hooks/usePageTitle'

export default function TrainingEmpowerment() {
  usePageTitle('Training & Empowerment | 10X Good')

  return (
    <>
      <PageBanner title="Training & Empowerment" image="/img/bg/training-empowerment.jpg" />

      <section className="literacy-section">
        <Container>
          <IntroQuote>{intro}</IntroQuote>
          {articles.map((article, i) => (
            <FeatureRow key={article.href} {...article} reverse={i % 2 === 1} />
          ))}
        </Container>
      </section>

      <PhotoBand {...teacherApp} shape="rounded" />

      <section className="digiquity miycn">
        <Container>
          <FeatureRow {...miycn} />
        </Container>
      </section>

      {/* Two stories side by side, each with its image beside its text */}
      <section className="paired-stories">
        <Container>
          <Row className="gx-5">
            {pairedStories.map(({ title, text, href, image, alt }) => (
              <Col md={6} key={href} className="story-pair" data-aos="fade-up" data-aos-duration="1000">
                <Row>
                  <Col lg={6}>
                    <div className="img-wrap">
                      <Image src={image} alt={alt} fluid loading="lazy" />
                    </div>
                  </Col>
                  <Col lg={6}>
                    <div className="magazine-content">
                      <h2 className="fourth-heading">{title}</h2>
                      <p>{text}</p>
                      <ExploreButton href={href} />
                    </div>
                  </Col>
                </Row>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  )
}
