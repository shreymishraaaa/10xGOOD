import { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { contact, LATEST_MAGAZINE_URL, LIVE_SITE, pathways, publications, readership, themes } from '../data/siteData'

const fadeUp = (delay) => ({
  'data-aos': 'fade-up',
  'data-aos-duration': '1000',
  ...(delay ? { 'data-aos-delay': String(delay) } : {}),
})

export function Hero() {
  return (
    <section className="hero-section">
      <Container>
        <Row {...fadeUp()}>
          <Col md={7}>
            <div className="main-content">
              <Image src="/img/logo.png" alt="10X Good" fluid />
              <h1>Because Good Deserves to Grow</h1>
              <p>A monthly digital publication</p>
              <Link to="/editions" className="btn primary-btn">
                Read the magazine
              </Link>
            </div>
          </Col>
          <Col md={5}>
            <div className="latest-magazine-cover">
              <span>latest</span>
              <Link to={LATEST_MAGAZINE_URL}>
                <Image src="/img/oct2024.webp" alt="10X Good October 2024 issue cover" fluid />
                <span className="read-btn">read</span>
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

// Counts from 0 to `value` the first time it scrolls into view.
function CountUp({ value, suffix = '', label }) {
  const ref = useRef(null)
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shown, setShown] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min((now - start) / 1600, 1)
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, reduceMotion])

  return (
    <div className="stat" ref={ref}>
      <span className="stat-value">
        {shown.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export function Pathways() {
  return (
    <section className="pathways-section">
      <Container>
        <h2 className="secondary-heading">pathways</h2>
        <Row>
          {pathways.map(({ text, icon, delay }, i) => (
            <Col md={6} lg={4} key={text} {...fadeUp(delay)}>
              <div className="pathcard">
                <span className="pathcard-icon" aria-hidden="true">
                  <i className={`fa ${icon}`} />
                </span>
                <p>{text}</p>
                <span className="pathcard-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            </Col>
          ))}
        </Row>
        <div className="stats-band" {...fadeUp()}>
          <p className="stats-title">Our readership</p>
          <Row className="g-0">
            {readership.map((stat) => (
              <Col xs={12} sm={4} key={stat.label}>
                <CountUp {...stat} />
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  )
}

export function LastingImpact() {
  return (
    <section className="lasting-impact">
      <Container>
        <Row className="align-items-center">
          <Col md={6} {...fadeUp()}>
            <Image src="/img/sunita-gandhi.webp" alt="Dr. Sunita Gandhi" fluid />
          </Col>
          <Col md={6}>
            <div className="content">
              <h2 className="secondary-heading">A LASTING IMPACT</h2>
              <p>
                We are delighted to welcome you to &apos;10XGood&apos; digital magazine - a platform solely
                dedicated to recognizing and sharing the commendable work carried out by organizations
                worldwide in support of the United Nations&apos; Sustainable Development Goals (SDGs). Our
                goal is to inspire and promote collaboration among stakeholders through showcasing
                effective practices and inspiring stories to achieve the SDGs.
              </p>
              <div className="mobilecentered">
                <Button href={`${LIVE_SITE}/a-lasting-impact.html`} className="primary-btn">
                  Read More
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export function CurrentThemes() {
  return (
    <section className="current-theme">
      <Container>
        <h2 className="secondary-heading">CURRENT THEMES</h2>
        <Row className="pt-3">
          {themes.map(({ title, items }, i) => (
            <Col md={6} key={title} {...fadeUp(Math.min(200 * (i + 1), 600))}>
              <div className="current-cards">
                <h6>{title}</h6>
                <div className="themeslist">
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export function EducationEmergency() {
  return (
    <section className="kids-invitation">
      <Container>
        <Row className="align-items-center">
          <Col md={5}>
            <div className="content">
              <h2 className="secondary-heading">GREATEST EDUCATION EMERGENCY</h2>
              <p>
                We invite your partnership to address India&rsquo;s greatest education emergency (
                <a href={`${LIVE_SITE}/greatest-education-emergency.html`}>
                  <strong>find out more</strong>
                </a>
                ).
              </p>
            </div>
          </Col>
          <Col md={7} {...fadeUp(200)}>
            <Image src="/img/kids.webp" alt="Kids Invitation" fluid />
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export function AboutDevi() {
  return (
    <section className="who-we-are">
      <Container>
        <h2 className="secondary-heading">ABOUT DEVI SANSTHAN</h2>
        <Row>
          <Col md={6} {...fadeUp(200)}>
            <Image src="/img/who-we-are.webp" alt="Who we are" fluid />
          </Col>
          <Col md={6}>
            <div className="content">
              <span className="green-text">WHO WE ARE?</span>
              <p>
                DEVI Sansthan (Dignity Education Vision International) is a global non-profit organisation.
                Through its disruptive ALfA- -Accelea Literacy program, DEVI is creating large-scale
                transformation by implementing research-based, swift, scalable and replicable methods and
                approaches to FLN.
              </p>
              <div className="mobilecentered">
                <Button as={Link} to="/about" className="primary-btn">
                  Read More
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export function OtherPublications() {
  return (
    <section className="other-initiatives">
      <Container>
        <h2 className="secondary-heading">OTHER PUBLICATIONS</h2>
        <Row className="g-4 gy-md-5">
          {publications.map(({ img, alt, href }, i) => (
            <Col xs={6} md={3} key={alt} {...fadeUp(200 * (i + 1))}>
              <div className="other-cards">
                <div className="ini-img">
                  <Image src={img} alt={alt} fluid loading="lazy" />
                </div>
                {href && (
                  <div className="ini-link">
                    <a href={href} target="_blank" rel="noreferrer">
                      read it here
                    </a>
                  </div>
                )}
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export function Contact() {
  const items = [
    { icon: 'fa-phone', node: <a href={contact.phone.href}>{contact.phone.display}</a> },
    { icon: 'fa-map-marker', node: <p>{contact.address}</p> },
    { icon: 'fa-envelope-o', node: <a href={`mailto:${contact.email}`}>{contact.email}</a> },
  ]
  return (
    <section className="home-contact">
      <Container>
        <h2 className="secondary-heading text-center">contact</h2>
        <Row>
          {items.map(({ icon, node }, i) => (
            <Col md={4} key={icon} {...fadeUp(200 + 100 * i)}>
              <div className="info">
                <div className="icon">
                  <i className={`fa ${icon}`} aria-hidden="true" />
                </div>
                <div className="info-link">{node}</div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}
