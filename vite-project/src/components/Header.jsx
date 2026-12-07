import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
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

// Sends the query to /search; keeps showing the current query while on that page.
function SearchBox() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const current = pathname === '/search' ? (params.get('q') ?? '') : ''

  const submit = (e) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q').trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <Form className="d-flex" role="search" onSubmit={submit} key={current}>
      <Form.Control name="q" type="search" placeholder="Search" aria-label="Search the site" defaultValue={current} />
      <button type="submit" aria-label="Search">
        <i className="fa fa-search" aria-hidden="true" />
      </button>
    </Form>
  )
}

function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

export default function Header() {
  const scrolled = useScrolled()
  return (
    <>
      <div className="topheader">
        <Container>
          <Row>
            <Col md={6}>
              <SocialLinks />
            </Col>
            <Col md={6}>
              <SearchBox />
            </Col>
          </Row>
        </Container>
      </div>

      <header className={`mainheader${scrolled ? ' scrolled' : ''}`}>
        <Navbar expand="lg" collapseOnSelect>
          <Container>
            <Navbar.Brand as={Link} to="/">
              <img src="/img/logo.png" alt="10X Good" className="img-fluid" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-nav" aria-label="Toggle menu">
              <span className="burger" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </Navbar.Toggle>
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
      </header>
    </>
  )
}
