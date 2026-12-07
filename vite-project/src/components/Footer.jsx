import { Col, Container, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { LATEST_EDITION } from '../data/editions'
import {
  contact,
  LATEST_MAGAZINE_URL,
  navItems,
  ORG_NAME,
  policyLinks,
  socialLinks,
  SUBSCRIBE_URL,
  TAGLINE,
} from '../data/siteData'

export function LatestMagazineBadge() {
  return (
    <div className="our-latest-magazine">
      <Link to={LATEST_MAGAZINE_URL}>
        latest magazine <sup>new</sup>
      </Link>
    </div>
  )
}

const focusAreas = navItems.find((item) => item.label === 'Focus Areas').children
const explore = [
  { label: 'About Us', href: '/about' },
  { label: 'D-Talks', href: '/d-talks' },
  { label: 'GETI Talks', href: '/geti-talks' },
  { label: 'Magazine editions', href: '/editions' },
  { label: 'Devi Posts', href: '/devi' },
]

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h3 className="footer-heading">{title}</h3>
      <ul className="footer-links">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link to={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const policies = policyLinks.filter((p) => p.href)

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <Container className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div>
            <h2>Read the {LATEST_EDITION.label} edition</h2>
            <p>Stories of organisations making good grow — free to read online.</p>
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link to={LATEST_MAGAZINE_URL} className="btn footer-btn-light">
              Read now
            </Link>
            <a href={SUBSCRIBE_URL} className="btn footer-btn-outline">
              Subscribe
            </a>
          </div>
        </Container>
      </div>

      <Container className="footer-main">
        <Row className="gy-5">
          <Col lg={4} md={12}>
            <Link to="/" className="footer-logo" aria-label="10X Good home">
              <Image src="/img/logo.png" alt="10X Good" fluid />
            </Link>
            <p className="footer-tagline">{TAGLINE}</p>
            <ul className="footer-social">
              {socialLinks.map(({ icon, label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <i className={`fa ${icon}`} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Col>
          <Col lg={3} md={4} sm={6}>
            <LinkColumn title="Focus Areas" links={focusAreas} />
          </Col>
          <Col lg={2} md={4} sm={6}>
            <LinkColumn title="Explore" links={explore} />
          </Col>
          <Col lg={3} md={4}>
            <h3 className="footer-heading">Get in touch</h3>
            <ul className="footer-contact">
              <li>
                <i className="fa fa-phone" aria-hidden="true" />
                <a href={contact.phone.href}>{contact.phone.display}</a>
              </li>
              <li>
                <i className="fa fa-envelope-o" aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <i className="fa fa-map-marker" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>

      <div className="footer-bottom">
        <Container className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <p className="mb-0">
            &copy; {year} {ORG_NAME}. All rights reserved.
          </p>
          {policies.length > 0 && (
            <ul className="footer-policies">
              {policies.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </div>
    </footer>
  )
}
