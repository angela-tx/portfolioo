import { CaseFigure, CaseSection, CaseSplit } from './CaseParts'
import { CaseBullets } from './CaseBullets'
import type { ProjectStory } from '../types'
import { CaseIntro } from './CaseIntro'

export function EncoreCase({ story }: { story: ProjectStory }) {
  const [problem, solution, lessons] = story.sections
  const [flow, team] = story.gallery ?? []

  return (
    <article className="case-study">
      <CaseIntro
        story={story}
        name="Encore"
        alt="Encore’s concert feed, friends list and seat sharing screens"
        size={[2230, 1250]}
        result="2/220" resultLabel="projects"
      >
        <CaseBullets pinnedEvent="SFU StormHacks" items={['Stream Winner']} intro />
      </CaseIntro>

      <CaseSection title={problem.title}>
        <p>{problem.text}</p>
        <ol className="grid gap-2" role="list">
          {problem.bullets?.map((point, index) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true">({index + 1})</span>
              <span>{point}</span>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection title={solution.title}>
        <p>{solution.text}</p>
        <p>{solution.closing}</p>
        {solution.inlineVisual && (
          <CaseFigure {...solution.inlineVisual} />
        )}
      </CaseSection>

      <CaseSection title="growth strategy">
        <p>Rather than mass user acquisition, we focus on getting people you already know onto the platform.</p>
        <p>Our <strong className="font-semibold">North Star Metric</strong> is the percentage of users who successfully connect with at least one person at an event. This is similar to other social apps, where there’s a cold start risk of no friends on the platform leading to no value.</p>
        <p>To support this, we would focus on a “group invite” strategy, where a shareable event link lets someone add their friends so users immediately see people they know in attendance.</p>
      </CaseSection>

      <CaseSplit>
        <CaseSection title={lessons.title}>
          <CaseBullets items={lessons.bullets} />
        </CaseSection>
        {team && <CaseFigure {...team} caption="Our team :)" />}
      </CaseSplit>
      {flow && <CaseFigure {...flow} />}
    </article>
  )
}
