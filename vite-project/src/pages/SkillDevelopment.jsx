import { Container } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import { FeatureRow, IntroQuote } from '../components/FocusArea'
import { articles, intro } from '../data/skillDevelopment'
import usePageTitle from '../hooks/usePageTitle'

export default function SkillDevelopment() {
  usePageTitle('Skill Development & Employability | 10X Good')

  return (
    <>
      <PageBanner title="Skill Development & Employability" image="/img/bg/skill-development.jpg" />
      <section className="literacy-section">
        <Container>
          <IntroQuote>{intro}</IntroQuote>
          {articles.map((article, i) => (
            <FeatureRow key={article.href} {...article} reverse={i % 2 === 1} />
          ))}
        </Container>
      </section>
    </>
  )
}
