import { CaseFigure, CaseQuote, CaseSection, CaseSplit } from '../components/CaseParts'
import { CaseBullets } from '../components/CaseBullets'
import { EncoreCase } from '../components/EncoreCase'
import { SafespaceCase } from '../components/SafespaceCase'
import { CaseIntro } from '../components/CaseIntro'
import { BananaCase } from '../components/BananaCase'
import { BlueprintCase } from '../components/BlueprintCase'
import { Navigate, useParams } from 'react-router-dom'
import { projectStories } from '../data'

export const ProjectPage = () => {
  const { slug } = useParams()
  const story = projectStories.find((item) => item.id === slug)
  if (!story) {
    return <Navigate to="/work" replace />
  }

  if (story.id === 'encore') return <EncoreCase story={story} />
  if (story.id === 'doomagotchi') {
    const [overview] = story.sections
    const [diagram] = story.gallery ?? []
    return (
      <article className="case-study">
        <CaseIntro
          story={story}
          name={story.title}
          alt="How does it work? Doomie’s health changes as you browse, with reactions powered by Gemini, JavaScript and Twilio."
          size={[1920, 1080]}
          result="+5 HP" resultLabel="per video"
        >
          <CaseBullets pinnedEvent="SFU SillyHacks" intro />
        </CaseIntro>
        <CaseSection title={overview.title}>
          <CaseQuote>{overview.quote}</CaseQuote>
          <p>{overview.text}</p>
          <CaseBullets items={overview.bullets} />
        </CaseSection>
        {diagram && <CaseFigure {...diagram} />}
      </article>
    )
  }
  if (story.id === 'blueprint') return <BlueprintCase story={story} />
  if (story.id === 'safespace') return <SafespaceCase story={story} />
  if (story.id === 'banana-art-lab') return <BananaCase story={story} />
  if (story.id === 'marketing-association-membership-portal') {
    return (
      <article className="case-study">
        <CaseIntro
          story={story}
          name={story.title}
          compactTitle
          result="500+"
          resultLabel="Active members"
          stacked
          media={
            <CaseFigure src={story.hero} size={[1518, 1078]} eager
              alt="MA Mentorship Hub with filters for company, role and topic"
              caption="50+ alumni and current execs across 19 companies in the MA Mentorship Hub" />
          }
        >
          <CaseBullets items={['Generated $6,000+ in revenue', 'Reduced admin workload by 50%']} intro />
        </CaseIntro>
      </article>
    )
  }
  if (story.id === 'hootsuite') {
    return (
      <article className="case-study">
        <CaseIntro
          story={story}
          name="Hootsuite Marketing Transformation Intern"
          compactTitle
          alt="Hootsuite Enterprise landing page with product messaging and a demo request"
          size={[2314, 1652]}
        />
      </article>
    )
  }
  if (story.id === 'bakd-cookies-consulting') {
    const drinks = story.sections.find(section => section.inlineVisual)
    return (
      <article className="case-study">
        <CaseIntro
          story={story}
          name="BAK’D Cookies"
          alt="BAK’D packaging, digital marketing and product concepts with illustrated cookie characters"
          size={[1920, 1080]}
          coverClassName="aspect-[5/2] object-cover"
          result={
            <span className="whitespace-nowrap">
              <svg aria-hidden="true" className="inline-block h-[0.7em] w-[0.5em] align-baseline" viewBox="0 0 30 42" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 42V2M2 16 15 2l13 14" />
              </svg>{' '}
              12%<span className="sr-only"> increase in </span>
            </span>
          }
          resultLabel="conversion across channels"
          stacked
        />
        <CaseSplit wideText>
          <div className="grid gap-8">
            {story.sections.map(section => (
              <CaseSection key={section.title} title={section.title}>
                <p>{section.text}</p>
              </CaseSection>
            ))}
          </div>
          {drinks?.inlineVisual && (
            <CaseFigure {...drinks.inlineVisual} size={[728, 790]} caption={drinks.inlineCaption}
              className="mx-auto w-full max-w-[400px]" crop="aspect-square object-cover" />
          )}
        </CaseSplit>
      </article>
    )
  }

  return <Navigate to="/work" replace />
}
