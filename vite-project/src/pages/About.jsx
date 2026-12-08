import { Col, Container, Image, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { FocusTiles, Pathways } from '../components/Sections'
import usePageTitle from '../hooks/usePageTitle'

const fadeUp = (delay = 0) => ({ 'data-aos': 'fade-up', 'data-aos-duration': '1000', 'data-aos-delay': String(delay) })

export default function About() {
  usePageTitle('About Us | 10X Good')

  return (
    <>
      <PageBanner title="ABOUT US" image="/img/bg/about-us.jpg" />
      <section className="more-lasting-impact">
        <Container>
          <Row className="align-items-center gy-4">
            <Col md={6} {...fadeUp()}>
              <span className="section-eyebrow">Who we are</span>
              <h2 className="fourth-heading">About DEVI Sansthan</h2>
              <p>
                DEVI Sansthan (Dignity Education Vision International) is a leading global non-profit
                organization dedicated to empowering education worldwide. Through its research-backed ALfA
                (Accelerating Learning for All), DEVI Sansthan aims to achieve universal literacy, foster
                climate action, promote global citizenship, and enhance socio-emotional well-being. Working in
                collaboration with governments, DEVI Sansthan advocates for policy reforms that drive
                widespread impact. For further details, please visit{' '}
                <a
                  href="http://www.dignityeducation.org"
                  target="_blank"
                  rel="noreferrer"
                  className="internal-link"
                >
                  www.dignityeducation.org
                </a>
                .
              </p>
            </Col>
            <Col md={6} {...fadeUp(200)}>
              <div className="featured-image">
                <Image src="/img/about-devi-sansthan.webp" alt="About Devi Sansthan" fluid rounded />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about-mission">
        <Container>
          <div className="mission-card" {...fadeUp()}>
            <span className="section-eyebrow">Our mission</span>
            <p className="mission-text">
              A platform solely dedicated to recognizing and sharing the commendable work carried out by
              organizations worldwide in support of the United Nations&apos; Sustainable Development Goals.
            </p>
            <p className="mission-sub">
              Our goal is to inspire and promote collaboration among stakeholders through showcasing effective
              practices and inspiring stories to achieve the SDGs.
            </p>
          </div>
          <div className="section-intro about-focus-intro" {...fadeUp()}>
            <span className="section-eyebrow">Focus areas</span>
            <h2 className="secondary-heading">What we cover</h2>
          </div>
          <FocusTiles />
        </Container>
      </section>

      <Pathways />
    </>
  )
}
