import { Container } from 'react-bootstrap'

// Dark-tinted title banner used at the top of every inner page.
export default function PageBanner({ title, image }) {
  return (
    <div className="inner-page-banner" style={{ '--banner-image': `url("${image}")` }}>
      <Container>
        <h1 className="pages-title">{title}</h1>
      </Container>
    </div>
  )
}
