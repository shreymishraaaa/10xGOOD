import { Button, Col, Container, Image, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { callToAction, graphics, intro } from '../data/getiTalks'
import usePageTitle from '../hooks/usePageTitle'

export default function GetiTalks() {
  usePageTitle('GETI Talks | 10X Good')

  return (
    <>
      <PageBanner title="GETI Talks" image="/img/bg/geti-talks.jpg" />

      <section className="geti-talks">
        <Container>
          {/* Image floats left of the text on wide screens, sits above it otherwise */}
          <div className="geti-contents clearfix">
            <div className="geti-image" data-aos="fade-up" data-aos-duration="1000">
              <Image src={intro.image} alt="GETI Talks" fluid rounded />
            </div>
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="geti-call-to-action">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <em>{callToAction.text}</em>
            </Col>
            <Col md={6}>
              <div className="join-btn">
                <Button
                  href={callToAction.joinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-btn join"
                >
                  join us
                </Button>
                <Button
                  href={callToAction.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-btn watch"
                >
                  watch live
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="geti-graph">
        <Container>
          <Row className="gy-4">
            {graphics.map(({ src, alt }) => (
              <Col md={6} key={src}>
                <Image src={src} alt={alt} fluid loading="lazy" />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  )
}
