import { Col, Container, Image, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import usePageTitle from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About Us | 10X Good')

  return (
    <>
      <PageBanner title="ABOUT US" image="/img/bg/about-us.jpg" />
      <section className="more-lasting-impact">
        <Container>
          <Row className="align-items-center gy-4">
            <Col md={6} data-aos="fade-up" data-aos-duration="1000">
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
            <Col md={6} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
              <div className="featured-image">
                <Image src="/img/about-devi-sansthan.webp" alt="About Devi Sansthan" fluid rounded />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}
