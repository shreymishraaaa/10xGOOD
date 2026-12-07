import { Col, Container, Row } from 'react-bootstrap'
import { Link, Navigate, useParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { deviPosts, findPost, formatDate, readingTime } from '../data/deviPosts'
import usePageTitle from '../hooks/usePageTitle'

function PostBody({ blocks }) {
  return blocks.map((block, i) => {
    if (block.h2) return <h2 key={i}>{block.h2}</h2>
    if (block.ul)
      return (
        <ul key={i}>
          {block.ul.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    if (block.quote)
      return (
        <figure key={i}>
          <blockquote className="blockquote mb-2">
            <p>{block.quote}</p>
          </blockquote>
          {block.by && <figcaption className="blockquote-footer mb-0">{block.by}</figcaption>}
        </figure>
      )
    return <p key={i}>{block.p}</p>
  })
}

export default function DeviPost() {
  const { slug } = useParams()
  const post = findPost(slug)
  usePageTitle(post ? `${post.title} | Devi Posts | 10X Good` : 'Devi Posts | 10X Good')

  if (!post) return <Navigate to="/devi" replace />

  const recent = deviPosts.filter((p) => p.slug !== post.slug).slice(0, 3)
  const date = formatDate(post.date)

  return (
    <>
      <PageBanner title={post.title} image="/img/bg/devi.webp" />
      <section className="single-blog-page">
        <Container>
          <Row className="gy-5">
            <Col lg={8}>
              <article>
                <img src={post.image} alt="" className="single-image" />
                <div className="post-meta">
                  <span className="cat-title">{post.category}</span>
                  {date && <span>{date}</span>}
                  <span>{readingTime(post)} min read</span>
                </div>
                <PostBody blocks={post.body} />
              </article>
              <Link to="/devi" className="back-link">
                <i className="fa fa-angle-left" aria-hidden="true" /> All Devi posts
              </Link>
            </Col>

            {recent.length > 0 && (
              <Col lg={4}>
                <aside className="category-list">
                  <h4>recent posts</h4>
                  <div className="recent-post">
                    {recent.map((p) => (
                      <div className="post-wise" key={p.slug}>
                        <div className="post-img">
                          <img src={p.image} alt="" loading="lazy" />
                        </div>
                        <div className="post-content">
                          <h5>
                            <Link to={`/devi/${p.slug}`}>{p.title}</Link>
                          </h5>
                          <p>{p.excerpt}</p>
                          <Link to={`/devi/${p.slug}`} className="read-more">
                            read more
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </aside>
              </Col>
            )}
          </Row>
        </Container>
      </section>
    </>
  )
}
