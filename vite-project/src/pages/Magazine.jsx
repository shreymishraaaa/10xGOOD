import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Button, ButtonGroup, Col, Container, Form, Modal, Offcanvas, Row, Spinner } from 'react-bootstrap'
import { editions, editionPath, findEdition, pageImage, thumbImage } from '../data/editions'
import usePageTitle from '../hooks/usePageTitle'

const DESKTOP_QUERY = '(min-width: 992px)'

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return isDesktop
}

// Pages shown together. Desktop: cover alone, then 2–3, 4–5, ... (an even last page sits alone).
// Mobile: one page at a time.
function spreadFor(page, total, twoUp) {
  if (!twoUp || page === 1) return [page]
  const left = page % 2 === 0 ? page : page - 1
  return left + 1 <= total ? [left, left + 1] : [left]
}

// Search params for page n (page 1 keeps the URL clean).
function pageParams(n, total) {
  const target = Math.min(Math.max(n, 1), total)
  return target > 1 ? { page: String(target) } : {}
}

function MagazinePage({ slug, n, onZoom }) {
  const src = pageImage(slug, n)
  const [loaded, setLoaded] = useState(false)
  return (
    <button type="button" className="mag-page" onClick={() => onZoom(n)} aria-label={`Zoom in on page ${n}`}>
      {!loaded && <Spinner animation="border" variant="success" className="mag-page-spinner" />}
      <img src={src} alt={`Page ${n}`} onLoad={() => setLoaded(true)} className={loaded ? 'loaded' : ''} />
    </button>
  )
}

export default function Magazine() {
  const { slug } = useParams()
  const edition = findEdition(slug)
  const [params, setParams] = useSearchParams()
  const isDesktop = useIsDesktop()
  const [showThumbs, setShowThumbs] = useState(false)
  const [zoomPage, setZoomPage] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const viewerRef = useRef(null)
  const touchX = useRef(null)

  usePageTitle(edition ? `10X Good Magazine – ${edition.label}` : '10X Good Magazine')

  const total = edition?.pages ?? 1
  const requested = Number.parseInt(params.get('page') ?? '1', 10)
  const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), total) : 1
  const spread = spreadFor(page, total, isDesktop)
  const first = spread[0]
  const last = spread[spread.length - 1]

  const goTo = (n) => setParams(pageParams(n, total), { replace: true })
  const next = () => last < total && goTo(last + 1)
  const prev = () => first > 1 && goTo(first - 1)

  // Keyboard navigation (ignored while typing in a field or while zoomed).
  useEffect(() => {
    const onKey = (e) => {
      if (zoomPage || e.target.closest?.('input, textarea')) return
      const target = {
        ArrowRight: last < total ? last + 1 : null,
        ArrowLeft: first > 1 ? first - 1 : null,
        Home: 1,
        End: total,
      }[e.key]
      if (target != null) setParams(pageParams(target, total), { replace: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [first, last, total, zoomPage, setParams])

  // Warm the cache for the neighbouring spreads so page turns feel instant.
  useEffect(() => {
    if (!edition) return
    const around = [first - 2, first - 1, last + 1, last + 2].filter((n) => n >= 1 && n <= total)
    around.forEach((n) => {
      const img = new window.Image()
      img.src = pageImage(edition.slug, n)
    })
  }, [edition, first, last, total])

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else viewerRef.current?.requestFullscreen?.()
  }

  if (!edition) return <Navigate to="/editions" replace />

  const pageLabel = spread.length === 2 ? `Pages ${first}–${last}` : `Page ${first}`
  const others = editions.filter((e) => e.slug !== edition.slug)

  return (
    <>
      <section className="magazine-viewer" ref={viewerRef}>
        <div className="mag-toolbar">
          <Container fluid="xl" className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
            <div className="mag-title">
              <Link to="/editions" className="mag-back" aria-label="All editions">
                <i className="fa fa-angle-left" aria-hidden="true" />
              </Link>
              <span>
                10X Good <strong>{edition.label}</strong>
              </span>
            </div>
            <ButtonGroup size="sm">
              <Button variant="outline-light" onClick={() => setShowThumbs(true)}>
                <i className="fa fa-th-large" aria-hidden="true" /> <span className="d-none d-sm-inline">Pages</span>
              </Button>
              <Button variant="outline-light" onClick={toggleFullscreen} aria-label="Toggle full screen">
                <i className={`fa ${isFullscreen ? 'fa-compress' : 'fa-expand'}`} aria-hidden="true" />
              </Button>
            </ButtonGroup>
          </Container>
        </div>

        <div
          className={`mag-stage ${spread.length === 2 ? 'two-up' : 'one-up'}`}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current == null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (dx < -50) next()
            else if (dx > 50) prev()
            touchX.current = null
          }}
        >
          <button type="button" className="mag-nav prev" onClick={prev} disabled={first <= 1} aria-label="Previous page">
            <i className="fa fa-angle-left" aria-hidden="true" />
          </button>

          <div className="mag-spread" key={`${first}-${last}`}>
            {spread.map((n) => (
              <MagazinePage key={n} slug={edition.slug} n={n} onZoom={setZoomPage} />
            ))}
          </div>

          <button type="button" className="mag-nav next" onClick={next} disabled={last >= total} aria-label="Next page">
            <i className="fa fa-angle-right" aria-hidden="true" />
          </button>
        </div>

        <div className="mag-footer">
          <Container fluid="xl" className="d-flex align-items-center gap-3">
            <span className="mag-count">
              {pageLabel} <span className="text-white-50">of {total}</span>
            </span>
            <Form.Range
              min={1}
              max={total}
              value={page}
              onChange={(e) => goTo(Number(e.target.value))}
              aria-label="Go to page"
            />
          </Container>
        </div>
      </section>

      <section className="more-editions">
        <Container>
          <h2 className="fourth-heading text-center mb-4">More editions</h2>
          <Row className="g-4 justify-content-center">
            {others.map((e) => (
              <Col xs={6} md={3} lg key={e.slug}>
                <Link to={editionPath(e.slug)} className="edition-card small">
                  <img src={thumbImage(e.slug, 1)} alt={`${e.label} cover`} loading="lazy" />
                  <span>{e.label}</span>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Offcanvas show={showThumbs} onHide={() => setShowThumbs(false)} placement="end" className="mag-thumbs">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{edition.label} · {total} pages</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Row className="g-3" xs={3}>
            {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
              <Col key={n}>
                <button
                  type="button"
                  className={`mag-thumb${spread.includes(n) ? ' active' : ''}`}
                  onClick={() => {
                    goTo(n)
                    setShowThumbs(false)
                  }}
                >
                  <img src={thumbImage(edition.slug, n)} alt="" loading="lazy" />
                  <span>{n}</span>
                </button>
              </Col>
            ))}
          </Row>
        </Offcanvas.Body>
      </Offcanvas>

      <Modal show={zoomPage != null} onHide={() => setZoomPage(null)} fullscreen className="mag-zoom">
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title>Page {zoomPage}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {zoomPage != null && <img src={pageImage(edition.slug, zoomPage)} alt={`Page ${zoomPage}`} />}
        </Modal.Body>
      </Modal>
    </>
  )
}
