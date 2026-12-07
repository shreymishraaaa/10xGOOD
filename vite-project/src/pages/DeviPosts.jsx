import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { deviPosts, formatDate, readingTime } from '../data/deviPosts'
import usePageTitle from '../hooks/usePageTitle'

function PostCard({ post, delay = 0 }) {
  const url = `/devi/${post.slug}`
  const date = formatDate(post.date)
  return (
    <article className="blog-card" data-aos="fade-up" data-aos-duration="800" data-aos-delay={delay}>
      <Link to={url} className="blog-image" tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" loading="lazy" />
        <span className="cat-title">{post.category}</span>
      </Link>
      <div className="blog-content">
        <h2>
          <Link to={url}>{post.title}</Link>
        </h2>
        <p>
          {post.excerpt}{' '}
          <Link to={url} className="read-more">
            Read More
          </Link>
        </p>
      </div>
      <div className="blog-review">
        <span>
          <i className="fa fa-clock-o" aria-hidden="true" /> {readingTime(post)} min read
        </span>
        {date && (
          <span>
            <i className="fa fa-calendar-o" aria-hidden="true" /> {date}
          </span>
        )}
      </div>
    </article>
  )
}

export default function DeviPosts() {
  usePageTitle('Devi Posts | 10X Good')

  return (
    <>
      <PageBanner title="Devi Posts" image="/img/bg/devi.webp" />
      <section className="blog-section">
        <Container>
          <Row className="g-4">
            {deviPosts.map((post, i) => (
              <Col lg={4} md={6} key={post.slug}>
                <PostCard post={post} delay={(i % 3) * 100} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  )
}
