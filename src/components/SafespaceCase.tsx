import { CaseFigure, CaseQuote, CaseSection, CaseSplit } from './CaseParts'
import { CaseBullets } from './CaseBullets'
import type { ProjectStory } from '../types'
import { CaseIntro } from './CaseIntro'

export function SafespaceCase({ story }: { story: ProjectStory }) {
  const [prompt, role, journal, lessons] = story.sections
  const [research, style] = story.gallery ?? []

  return (
    <article className="case-study">
      <CaseIntro
        story={story}
        name="safespace"
        alt="safespace screens for caring for a virtual cat, choosing wellness goals and activating an NFC sticker"
        size={[1348, 744]}
        result="2" resultLabel="awards"
      >
        <CaseBullets pinnedEvent="UBC UXathon" items={['1st Place - Advanced Stream', 'Best Pitch']} intro />
      </CaseIntro>

      <CaseSection title="the prompt">
        <CaseQuote>{prompt.quote}</CaseQuote>
      </CaseSection>

      <CaseSplit>
        <CaseSection title={role.title}>
          <p>{role.text}</p>
          <p>We kept coming back to one question. Instead of asking “What did you accomplish today?” what if we asked “Did you take time for your wellness goals today?”</p>
        </CaseSection>
        {research && <CaseFigure {...research} />}
      </CaseSplit>

      <CaseSection title={journal.title}>
        <p>{journal.text?.split(/(NFC journal sticker)/).map(part =>
          part === 'NFC journal sticker' ? <strong key={part} className="font-semibold">{part}</strong> : part
        )}</p>
        {journal.inlineVisual && (
          <CaseFigure {...journal.inlineVisual} caption="The rest and journaling flows, from tapping the sticker to logging time" />
        )}
      </CaseSection>

      <CaseSplit>
        <CaseSection title="meet your wellness cat">
          <p>Taking time for yourself is how you care for your cat. When you finish a recovery goal, your cat gets happier!</p>
        </CaseSection>
        {style && <CaseFigure {...style} />}
      </CaseSplit>

      <CaseSection title={lessons.title}>
        <CaseBullets items={lessons.bullets} />
      </CaseSection>
    </article>
  )
}
