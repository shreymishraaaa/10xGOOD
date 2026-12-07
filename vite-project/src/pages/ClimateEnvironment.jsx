import { Container } from 'react-bootstrap'
import PageBanner from '../components/PageBanner'
import {
  FeatureRow,
  IntroQuote,
  PhotoBand,
  PhotoComposition,
  RoundPhotoStories,
} from '../components/FocusArea'
import {
  articles,
  cms,
  intro,
  moreArticles,
  stewards,
  sustainability,
} from '../data/climateEnvironment'
import usePageTitle from '../hooks/usePageTitle'

export default function ClimateEnvironment() {
  usePageTitle('Climate & Environment | 10X Good')

  return (
    <>
      <PageBanner title="Climate & Environment" image="/img/bg/climate-environment.jpg" />

      <section className="literacy-section">
        <Container>
          <IntroQuote>{intro}</IntroQuote>
          {articles.map((article, i) => (
            <FeatureRow key={article.href} {...article} reverse={i % 2 === 1} />
          ))}
        </Container>
      </section>

      <PhotoBand {...stewards} shape="circle" />

      <PhotoComposition {...cms} />

      <RoundPhotoStories stories={sustainability} />

      <section className="literacy-section pt-0">
        <Container>
          {moreArticles.map((article, i) => (
            <FeatureRow key={article.href} {...article} reverse={i % 2 === 1} />
          ))}
        </Container>
      </section>
    </>
  )
}
