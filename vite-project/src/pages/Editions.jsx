import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { editions, editionPath, thumbImage } from '../data/editions'
import usePageTitle from '../hooks/usePageTitle'

export default function Editions() {
  usePageTitle('Editions | 10X Good')

  return (
    <>
      <PageBanner title="Editions" image="/img/bg/about-us.jpg" />
      <section className="editions-section">
        <Container>
          <Row className="g-4 g-lg-5">
            {editions.map((e, i) => (
              <Col xs={6} md={4} lg={3} key={e.slug} data-aos="fade-up" data-aos-duration="800" data-aos-delay={(i % 4) * 100}>
                <Link to={editionPath(e.slug)} className="edition-card">
                  {i === 0 && <span className="edition-badge">latest</span>}
                  <img src={thumbImage(e.slug, 1)} alt={`${e.label} cover`} loading="lazy" />
                  <span>{e.label}</span>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  )
}
