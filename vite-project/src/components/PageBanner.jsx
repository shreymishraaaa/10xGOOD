import { Container } from 'react-bootstrap'
import { Link, useLocation } from 'react-router-dom'
import { navItems } from '../data/siteData'

// Middle breadcrumb for the current path: the menu group a page sits under
// (e.g. Focus Areas), or the listing page for a detail route (e.g. /devi/x → Devi Posts).
function parentCrumb(pathname) {
  const group = navItems.find((item) => item.children?.some((child) => child.href === pathname))
  if (group) return { label: group.label }
  if (pathname.startsWith('/devi/')) return { label: 'Devi Posts', to: '/devi' }
  return null
}

// Title banner at the top of every inner page.
export default function PageBanner({ title, image }) {
  const { pathname } = useLocation()
  const parent = parentCrumb(pathname)

  return (
    <div className="inner-page-banner" style={{ '--banner-image': `url("${image}")` }}>
      <Container className="text-center">
        <h1 className="pages-title">{title}</h1>
        <nav aria-label="Breadcrumb">
          <ol className="banner-crumbs">
            <li>
              <Link to="/">Home</Link>
            </li>
            {parent && <li>{parent.to ? <Link to={parent.to}>{parent.label}</Link> : <span>{parent.label}</span>}</li>}
            <li aria-current="page">
              <span>{title}</span>
            </li>
          </ol>
        </nav>
      </Container>
      <span className="sdg-stripe" aria-hidden="true" />
    </div>
  )
}
