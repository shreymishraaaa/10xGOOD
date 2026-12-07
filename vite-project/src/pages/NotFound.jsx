import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Magazine editions', to: '/editions' },
  { label: 'D-Talks', to: '/d-talks' },
  { label: 'Search', to: '/search' },
]

export default function NotFound() {
  usePageTitle('Page not found | 10X Good')
  return (
    <section className="not-found">
      <Container className="text-center">
        <p className="not-found-code">404</p>
        <h1>This page doesn&apos;t exist</h1>
        <p>It may have moved, or the link may be mistyped. These might help:</p>
        <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
          {LINKS.map(({ label, to }, i) => (
            <Link key={to} to={to} className={`btn ${i === 0 ? 'primary-btn' : 'btn-outline-success'}`}>
              {label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
