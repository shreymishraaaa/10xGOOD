import { useState } from 'react'
import { Button, Col, Container, Image, Modal, Ratio, Row } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { D_TALKS_PLAYLIST_URL, dTalks } from '../data/dTalks'
import usePageTitle from '../hooks/usePageTitle'

function VideoModal({ talk, onHide }) {
  return (
    <Modal show={Boolean(talk)} onHide={onHide} size="xl" centered className="video-modal">
      <Modal.Header closeButton closeVariant="white">
        <Modal.Title>{talk?.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0">
        {talk && (
          <Ratio aspectRatio="16x9">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${talk.youtubeId}?autoplay=1&rel=0`}
              title={talk.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </Ratio>
        )}
      </Modal.Body>
    </Modal>
  )
}

export default function DTalks() {
  usePageTitle('D-Talks | 10X Good')
  const [playing, setPlaying] = useState(null)

  return (
    <>
      <PageBanner title="D Talks" image="/img/bg/d-talks.jpg" />

      <section className="d-talks">
        <Container>
          {dTalks.map((talk, i) => (
            <Row key={talk.youtubeId} className={`align-items-center talk-row${i % 2 ? ' reverse' : ''}`}>
              <Col lg={6} data-aos="fade-up" data-aos-duration="1000">
                <a
                  className="video-container"
                  href={`https://www.youtube.com/watch?v=${talk.youtubeId}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setPlaying(talk)
                  }}
                  aria-label={`Play video: ${talk.title}`}
                >
                  <Image src={talk.thumbnail} alt="" fluid loading={i > 1 ? 'lazy' : undefined} />
                  <span className="overlay-icon">
                    <img src="/img/youtube-logo.png" alt="" />
                  </span>
                </a>
              </Col>
              <Col lg={6}>
                <div className="video-description">
                  <h2 className="fourth-heading">{talk.title}</h2>
                  <p>{talk.description}</p>
                </div>
              </Col>
            </Row>
          ))}

          <div className="text-center">
            <Button href={D_TALKS_PLAYLIST_URL} target="_blank" rel="noreferrer" className="primary-btn">
              Read More
            </Button>
          </div>
        </Container>
      </section>

      <section className="geti-graph pt-0">
        <Container>
          <Row className="gy-4">
            <Col md={6}>
              <Image src="/img/d-talks/graphics-1.webp" alt="D-Talks highlights" fluid loading="lazy" />
            </Col>
            <Col md={6}>
              <Image src="/img/d-talks/graphics-2.webp" alt="D-Talks highlights" fluid loading="lazy" />
            </Col>
          </Row>
        </Container>
      </section>

      <VideoModal talk={playing} onHide={() => setPlaying(null)} />
    </>
  )
}
