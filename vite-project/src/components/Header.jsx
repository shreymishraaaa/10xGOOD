import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Button, Col, Container, Form, Nav, Navbar, NavDropdown, Row } from 'react-bootstrap'
import { navItems, socialLinks, SUBSCRIBE_URL } from '../data/siteData'

export function SocialLinks() {
  return (
    <div className="social-media">
      <ul>
        {socialLinks.map(({ icon, label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <i className={`fa ${icon}`} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Opens on hover at desktop widths (matching the original site), on click everywhere else.
function HoverDropdown({ item }) {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()
  const isActive = item.children.some((child) => child.href === pathname)
  const isDesktop = () => window.matchMedia('(min-width: 992px)').matches

  return (
    <NavDropdown
      title={item.label}
      active={isActive}
      show={show}
      onToggle={(next) => setShow(next)}
      onMouseEnter={() => isDesktop() && setShow(true)}
      onMouseLeave={() => isDesktop() && setShow(false)}
    >
      {item.children.map((child) => (
        <NavDropdown.Item
          key={child.label}
          {...(child.href.startsWith('/')
            ? { as: NavLink, to: child.href, eventKey: child.href }
            : { href: child.href })}
          {...(item.newTab ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {child.label}
        </NavDropdown.Item>
      ))}
    </NavDropdown>
  )
}

export default function Header() {
  return (
    <header>
      <div className="topheader">
        <Container>
          <Row>
            <Col md={6}>
              <SocialLinks />
            </Col>
            <Col md={6}>
              <Form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
                <Form.Control type="search" placeholder="Search" aria-label="Search" />
                <button type="submit" aria-label="Search">
                  <i className="fa fa-search" aria-hidden="true" />
                </button>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="mainheader">
        <Navbar expand="lg" collapseOnSelect>
          <Container>
            <Navbar.Brand as={Link} to="/">
              <img src="/img/logo.png" alt="10X Good" className="img-fluid" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-nav" />
            <Navbar.Collapse id="main-nav">
              <Nav className="ms-auto">
                {navItems.map((item) =>
                  item.children ? (
                    <HoverDropdown key={item.label} item={item} />
                  ) : item.href.startsWith('/') ? (
                    <Nav.Link key={item.label} as={NavLink} to={item.href} end={item.href === '/'} eventKey={item.href}>
                      {item.label}
                    </Nav.Link>
                  ) : (
                    <Nav.Link key={item.label} href={item.href}>
                      {item.label}
                    </Nav.Link>
                  ),
                )}
                <Button href={SUBSCRIBE_URL} className="subscribe-btn">
                  subscribe now
                </Button>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </header>
  )
}
