import { Col, Container, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { LATEST_MAGAZINE_URL } from '../data/siteData'
import { SocialLinks } from './Header'

export function LatestMagazineBadge() {
  return (
    <div className="our-latest-magazine">
      <Link to={LATEST_MAGAZINE_URL}>
        latest magazine <sup>new</sup>
      </Link>
    </div>
  )
}

export default function Footer() {
  return (
    <footer>
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <div className="footer-logo">
              <Image src="/img/logo.png" alt="10X Good" fluid />
            </div>
          </Col>
          <Col md={6}>
            <div className="footer-text">
              <ul>
                <li>
                  <a href="#">Privacy Policy Refund</a>
                </li>
                <li>&amp;</li>
                <li>
                  <a href="#">Cancellation Policy</a>
                </li>
              </ul>
              <p className="copyright">Copyrights &copy; 2023. Devi Sansthan All Rights Reserved</p>
            </div>
            <SocialLinks />
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
