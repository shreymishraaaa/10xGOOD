import { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {
  contact,
  LATEST_MAGAZINE_URL,
  LIVE_SITE,
  pathways,
  publications,
  readership,
  socialLinks,
  themes,
} from '../data/siteData'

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
              <div className="hero-actions">
                <Link to="/editions" className="btn primary-btn">
                  Read the magazine
                </Link>
                <a href="#themes" className="btn ghost-btn">
                  Explore themes <i className="fa fa-arrow-down" aria-hidden="true" />
                </a>
              </div>
              <ul className="hero-proof">
                {readership.map(({ value, suffix = '', label }) => (
                  <li key={label}>
                    <strong>
                      {value.toLocaleString('en-IN')}
                      {suffix}
                    </strong>{' '}
                    {label}
                  </li>
                ))}
              </ul>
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
function CountUp({ value, suffix = '', label, icon, color }) {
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
    <div className="stat" ref={ref} style={{ '--c': color }}>
      {icon && (
        <span className="stat-icon" aria-hidden="true">
          <i className={`fa ${icon}`} />
        </span>
      )}
      <span className="stat-value">
        {shown.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
      <span className="stat-bar" aria-hidden="true" />
    </div>
  )
}

// Moves the card's soft spotlight to follow the pointer (CSS reads --mx/--my).
function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function ReadershipBand() {
  return (
    <div className="stats-band" {...fadeUp()}>
      <Row className="align-items-center g-4">
        <Col lg={4}>
          <div className="stats-intro">
            <span className="section-eyebrow">Our readership</span>
            <h3>Good stories travel far</h3>
            <p>Every edition reaches readers across India and around the world.</p>
          </div>
        </Col>
        <Col lg={8}>
          <div className="stat-grid">
            {readership.map((stat) => (
              <CountUp key={stat.label} {...stat} />
            ))}
          </div>
        </Col>
      </Row>
    </div>
  )
}

// The four focus areas as compact link tiles (used on the About page).
export function FocusTiles() {
  return (
    <Row className="g-3 focus-tiles">
      {themes.map(({ title, to, icon, color }, i) => (
        <Col sm={6} lg={3} key={title} {...fadeUp(i * 100)}>
          <Link to={to} className="focus-tile" style={{ '--c': color }}>
            <span className="focus-tile-icon" aria-hidden="true">
              <i className={`fa ${icon}`} />
            </span>
            <span className="focus-tile-title">{title}</span>
            <i className="fa fa-arrow-right focus-tile-arrow" aria-hidden="true" />
          </Link>
        </Col>
      ))}
    </Row>
  )
}

export function Pathways() {
  return (
    <section className="pathways-section">
      <Container>
        <div className="section-intro" {...fadeUp()}>
          <span className="section-eyebrow">Why write with us</span>
          <h2 className="secondary-heading">pathways</h2>
          <p className="section-lead">
            Six ways 10X Good helps you turn good work into a bigger, lasting impact.
          </p>
        </div>
        <Row className="g-4 pathways-grid">
          {pathways.map(({ title, text, icon, color }, i) => (
            <Col md={6} lg={4} key={title} {...fadeUp(i * 100)}>
              <article className="pathcard" style={{ '--c': color }} onPointerMove={trackPointer}>
                <div className="pathcard-top">
                  <span className="pathcard-icon" aria-hidden="true">
                    <i className={`fa ${icon}`} />
                  </span>
                  <span className="pathcard-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Col>
          ))}
        </Row>
        <ReadershipBand />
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
                <Button href={`${LIVE_SITE}/a-lasting-impact.html`} className="primary-btn btn-arrow">
                  Read More <i className="fa fa-arrow-right" aria-hidden="true" />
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
    <section className="current-theme" id="themes">
      <Container>
        <div className="section-intro" {...fadeUp()}>
          <span className="section-eyebrow">What we cover</span>
          <h2 className="secondary-heading">CURRENT THEMES</h2>
          <p className="section-lead">Four focus areas, explored through stories from classrooms, communities and governments.</p>
        </div>
        <Row className="g-4 themes-grid">
          {themes.map(({ title, items, to, image, icon, color }, i) => (
            <Col md={6} key={title} {...fadeUp(i * 120)}>
              <Link to={to} className="theme-card" style={{ '--c': color }}>
                <div className="theme-media">
                  <img src={image} alt="" loading="lazy" decoding="async" />
                  <span className="theme-icon" aria-hidden="true">
                    <i className={`fa ${icon}`} />
                  </span>
                  <span className="theme-count">{items.length} topics</span>
                  <h3>{title}</h3>
                </div>
                <ul className="theme-topics">
                  {items.map((item) => (
                    <li key={item}>
                      <i className="fa fa-check" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="theme-cta">
                  Explore this theme <i className="fa fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>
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
              <span className="section-eyebrow">Partner with us</span>
              <h2 className="secondary-heading">GREATEST EDUCATION EMERGENCY</h2>
              <p>We invite your partnership to address India&rsquo;s greatest education emergency.</p>
              <div className="hero-actions">
                <a
                  href={`${LIVE_SITE}/greatest-education-emergency.html`}
                  className="btn primary-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Find out more
                </a>
                <a href="#contact" className="btn ghost-btn">
                  Get in touch
                </a>
              </div>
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
                <Button as={Link} to="/about" className="primary-btn btn-arrow">
                  Read More <i className="fa fa-arrow-right" aria-hidden="true" />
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
        <div className="section-intro" {...fadeUp()}>
          <span className="section-eyebrow">From DEVI Sansthan</span>
          <h2 className="secondary-heading">OTHER PUBLICATIONS</h2>
          <p className="section-lead">Reports and guides on foundational literacy and change at scale.</p>
        </div>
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

const MAP_QUERY = encodeURIComponent(contact.address)
const TOPICS = ['Share a story', 'Partnership', 'Subscription', 'Something else']

// One contact detail: the whole row is a link; phone and email also get a copy button.
function ContactRow({ icon, label, value, href, external, copy }) {
  const [copied, setCopied] = useState(false)
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable: the link still works */
    }
  }
  return (
    <li className="contact-row">
      <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        <span className="contact-icon" aria-hidden="true">
          <i className={`fa ${icon}`} />
        </span>
        <span>
          <span className="contact-label">{label}</span>
          <span className="contact-value">{value}</span>
        </span>
      </a>
      {copy && (
        <button type="button" className="contact-copy" onClick={onCopy} aria-label={`Copy ${label.toLowerCase()}`}>
          <i className={`fa ${copied ? 'fa-check' : 'fa-clone'}`} aria-hidden="true" />
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      )}
    </li>
  )
}

// The form has no backend: sending opens the visitor's email app with everything filled in.
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `${form.topic} \u2014 ${form.name}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h3>Send us a message</h3>
      <fieldset className="topic-chips">
        <legend>What is it about?</legend>
        {TOPICS.map((t) => (
          <label key={t} className={form.topic === t ? 'active' : ''}>
            <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={set('topic')} />
            {t}
          </label>
        ))}
      </fieldset>
      <div className="form-grid">
        <label className="field">
          <span>Your name</span>
          <input type="text" required autoComplete="name" value={form.name} onChange={set('name')} placeholder="Jane Doe" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" required autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.org" />
        </label>
      </div>
      <label className="field field-grow">
        <span>Message</span>
        <textarea required rows={5} value={form.message} onChange={set('message')} placeholder="Tell us about your work, idea or question" />
      </label>
      <div className="form-foot">
        <button type="submit" className="btn primary-btn btn-arrow">
          Send message <i className="fa fa-paper-plane" aria-hidden="true" />
        </button>
        <small>Opens your email app with the message ready to send.</small>
      </div>
    </form>
  )
}

export function Contact() {
  const rows = [
    { icon: 'fa-phone', label: 'Call us', value: contact.phone.display, href: contact.phone.href, copy: true },
    { icon: 'fa-envelope-o', label: 'Email us', value: contact.email, href: `mailto:${contact.email}`, copy: true },
    {
      icon: 'fa-map-marker',
      label: 'Visit us',
      value: contact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
      external: true,
    },
  ]
  return (
    <section className="home-contact" id="contact">
      <Container>
        <div className="section-intro" {...fadeUp()}>
          <span className="section-eyebrow">Get in touch</span>
          <h2 className="secondary-heading">contact</h2>
          <p className="section-lead">Story ideas, partnerships or questions &mdash; we&rsquo;d love to hear from you.</p>
        </div>
        <div className="contact-shell" {...fadeUp()}>
          <Row className="g-0">
            <Col lg={5}>
              <div className="contact-panel">
                <h3>Let&rsquo;s talk</h3>
                <p>Reach the 10X Good team directly, or drop by our office in Lucknow.</p>
                <ul className="contact-list">
                  {rows.map((row) => (
                    <ContactRow key={row.label} {...row} />
                  ))}
                </ul>
                <div className="contact-map">
                  <iframe
                    title="Map showing the 10X Good office"
                    src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="contact-social">
                  {socialLinks.map(({ icon, label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                      <i className={`fa ${icon}`} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Col>
            <Col lg={7}>
              <ContactForm />
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  )
}
