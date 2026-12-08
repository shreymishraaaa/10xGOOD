import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Spinner } from 'react-bootstrap'
import AOS from 'aos'
import Header from './components/Header'
import Footer, { LatestMagazineBadge } from './components/Footer'
import Home from './pages/Home'

// Home ships in the main bundle; every other page loads on first visit.
const About = lazy(() => import('./pages/About'))
const DTalks = lazy(() => import('./pages/DTalks'))
const LiteracyEducation = lazy(() => import('./pages/LiteracyEducation'))
const SkillDevelopment = lazy(() => import('./pages/SkillDevelopment'))
const TrainingEmpowerment = lazy(() => import('./pages/TrainingEmpowerment'))
const ClimateEnvironment = lazy(() => import('./pages/ClimateEnvironment'))
const GetiTalks = lazy(() => import('./pages/GetiTalks'))
const Editions = lazy(() => import('./pages/Editions'))
const Magazine = lazy(() => import('./pages/Magazine'))
const DeviPosts = lazy(() => import('./pages/DeviPosts'))
const DeviPost = lazy(() => import('./pages/DeviPost'))
const Search = lazy(() => import('./pages/Search'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoading() {
  return (
    <div className="page-loading" role="status">
      <Spinner animation="border" variant="success" />
      <span className="visually-hidden">Loading…</span>
    </div>
  )
}

// Touch screens have no hover, so while scrolling, the cards crossing the middle of the
// screen get .is-active, which theme.css styles exactly like :hover.
const SPOTLIGHT = '.pathcard, .stat, .theme-card, .other-cards, .contact-row, .blog-card, .edition-card, .focus-tile'
function highlightCardsOnScroll() {
  if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return undefined
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting)),
    { rootMargin: '-38% 0px -38% 0px' },
  )
  document.querySelectorAll(SPOTLIGHT).forEach((el) => observer.observe(el))
  return () => observer.disconnect()
}

// Rendered inside Suspense, so it runs once the new page is actually on screen.
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    AOS.refreshHard()
    document.getElementById('main')?.focus({ preventScroll: true })
    return highlightCardsOnScroll()
  }, [pathname])
  return null
}

// Thin bar along the top edge showing how far down the page you are.
function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    let frame
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--progress', max > 0 ? String(window.scrollY / max) : '0')
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return <div className="scroll-progress" ref={bar} aria-hidden="true" />
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <i className="fa fa-angle-up" aria-hidden="true" />
    </button>
  )
}

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    AOS.init({ once: true, duration: 800, offset: 60 })
  }, [])

  return (
    <>
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
          <RouteEffects />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      {!pathname.startsWith('/magazine/') && <LatestMagazineBadge />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="d-talks" element={<DTalks />} />
          <Route path="literacy-and-education" element={<LiteracyEducation />} />
          <Route path="skill-development-and-employability" element={<SkillDevelopment />} />
          <Route path="training-empowerment" element={<TrainingEmpowerment />} />
          <Route path="climate-environment" element={<ClimateEnvironment />} />
          <Route path="geti-talks" element={<GetiTalks />} />
          <Route path="editions" element={<Editions />} />
          <Route path="magazine/:slug" element={<Magazine />} />
          <Route path="devi" element={<DeviPosts />} />
          <Route path="devi/:slug" element={<DeviPost />} />
          <Route path="search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
