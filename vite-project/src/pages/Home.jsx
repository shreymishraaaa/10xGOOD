import {
  AboutDevi,
  Contact,
  CurrentThemes,
  EducationEmergency,
  Hero,
  LastingImpact,
  OtherPublications,
  Pathways,
} from '../components/Sections'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle('10X Good | SDG Digital Magazine | Education, Literacy & Sustainability')

  return (
    <>
      <Hero />
      <Pathways />
      <LastingImpact />
      <CurrentThemes />
      <EducationEmergency />
      <AboutDevi />
      <OtherPublications />
      <Contact />
    </>
  )
}
