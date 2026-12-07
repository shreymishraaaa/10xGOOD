import { useEffect, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import AOS from 'aos'
import Header from './components/Header'
import Footer, { LatestMagazineBadge } from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import DTalks from './pages/DTalks'
import LiteracyEducation from './pages/LiteracyEducation'
import SkillDevelopment from './pages/SkillDevelopment'
import TrainingEmpowerment from './pages/TrainingEmpowerment'
import ClimateEnvironment from './pages/ClimateEnvironment'
import GetiTalks from './pages/GetiTalks'
import Editions from './pages/Editions'
import Magazine from './pages/Magazine'
import DeviPosts from './pages/DeviPosts'
import DeviPost from './pages/DeviPost'

function Loader() {
  const [loading, setLoading] = useState(document.readyState !== 'complete')

  useEffect(() => {
    if (!loading) return
    const done = () => setLoading(false)
    window.addEventListener('load', done)
    return () => window.removeEventListener('load', done)
  }, [loading])

  if (!loading) return null
  return (
    <div id="loader">
      <img src="/img/loader.gif" alt="Loading" />
    </div>
  )
}

// Shared chrome for every page; scrolls to top and re-scans animations on navigation.
function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    AOS.init({ once: true })
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    AOS.refreshHard()
  }, [pathname])

  return (
    <>
      <Loader />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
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
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
