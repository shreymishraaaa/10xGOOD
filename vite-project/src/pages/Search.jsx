import { Badge, Container, Form, ListGroup } from 'react-bootstrap'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { search } from '../data/searchIndex'
import usePageTitle from '../hooks/usePageTitle'

const SUGGESTIONS = ['literacy', 'climate', 'teachers', 'women', 'ALfA', 'October 2024']

function ResultLink({ href, children }) {
  return href.startsWith('/') ? (
    <Link to={href}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <i className="fa fa-external-link small" aria-hidden="true" />
    </a>
  )
}

export default function Search() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('q')?.trim() ?? ''
  const results = search(query)
  usePageTitle(query ? `Search: ${query} | 10X Good` : 'Search | 10X Good')

  const submit = (e) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q').trim()
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search', { replace: true })
  }

  return (
    <>
      <PageBanner title="Search" image="/img/bg/about-us.jpg" />
      <section className="search-page">
        <Container>
          <Form onSubmit={submit} role="search" className="search-page-form" key={query}>
            <Form.Control
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search articles, talks, editions…"
              aria-label="Search the site"
              autoFocus
            />
            <button type="submit" className="btn primary-btn">
              <i className="fa fa-search" aria-hidden="true" /> Search
            </button>
          </Form>

          {query ? (
            <p className="search-summary" aria-live="polite">
              {results.length
                ? `${results.length} result${results.length === 1 ? '' : 's'} for “${query}”`
                : `No results for “${query}”. Try a shorter or different word.`}
            </p>
          ) : (
            <p className="search-summary">Type a word above, or try one of these:</p>
          )}

          {results.length > 0 && (
            <ListGroup variant="flush" className="search-results">
              {results.map((r) => (
                <ListGroup.Item key={`${r.href}-${r.title}`}>
                  <Badge bg="light" text="success" className="mb-2">
                    {r.section}
                  </Badge>
                  <h2>
                    <ResultLink href={r.href}>{r.title}</ResultLink>
                  </h2>
                  {r.text && <p>{r.text.length > 220 ? `${r.text.slice(0, 220)}…` : r.text}</p>}
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}

          {(!query || !results.length) && (
            <div className="search-suggestions">
              {SUGGESTIONS.map((s) => (
                <Link key={s} to={`/search?q=${encodeURIComponent(s)}`} className="btn btn-outline-success btn-sm">
                  {s}
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
