import { CaseFigure, CaseSection, CaseSplit } from './CaseParts'
import { CaseBullets } from './CaseBullets'
import { CaseIntro } from './CaseIntro'
import type { ProjectStory } from '../types'

const palette = ['#FFFFFF', '#EDEAE7', '#FAB5A8', '#E9C540', '#33261E', '#1A130F']

export function BananaCase({ story }: { story: ProjectStory }) {
  const [research, comparison] = story.gallery ?? []
  const [role, brand, booking, impact] = story.sections

  return (
    <article className="case-study">
      <CaseIntro
        story={story}
        name="Banana Art Lab"
        alt="Banana Art Lab’s new homepage with a black cat curled up in a banana"
        size={[1982, 860]}
        result="1st" resultLabel="of 40 teams"
      >
        <CaseBullets pinnedEvent="FLUI Design Competition" items={['Stream Winner']} intro />
      </CaseIntro>

      <CaseSplit>
        <CaseSection title={role.title}>
          <p className="whitespace-pre-line">{role.text}</p>
        </CaseSection>
        {research && <CaseFigure {...research} />}
      </CaseSplit>

      <CaseSection title="what we found">
        <p>Banana Art Lab had plenty of workshops to choose from, but it wasn’t always clear how to book one. Of the <strong className="font-semibold text-title">3 competitors</strong> I looked at, <strong className="font-semibold text-title">none</strong> had a straightforward booking process either.</p>
      </CaseSection>

      <CaseSection title={brand.title}>
        <p className="whitespace-pre-line">{brand.text}</p>
        <figure className="grid overflow-hidden rounded-md border border-black/10 sm:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden">
            {/* Isolate the wordmark on the laptop screen in the original cover. */}
            <img src={story.hero} alt="Banana Art Lab wordmark with the cat, banana and ball of yarn" className="absolute left-1/2 top-1/2 w-[270%] max-w-none -translate-x-[50.8%] -translate-y-[51%]" />
          </div>
          <ul aria-label="Banana Art Lab colour palette" className="grid grid-cols-3">
            {palette.map((colour, index) => (
              <li key={colour} className="flex min-h-20 items-end p-2 font-mono text-xs sm:p-3"
                style={{ backgroundColor: colour, color: index < 4 ? '#1A130F' : '#FFFFFF' }}>
                {colour}
              </li>
            ))}
          </ul>
        </figure>
      </CaseSection>

      <CaseSection title="first time here?">
        <p><strong className="font-semibold text-title">38% of survey respondents</strong> were new to DIY crafts. We added a short intro below the logo so visitors could get a feel for the workshops before choosing one.</p>
        <p>Our client told us <strong className="font-semibold text-title">30% of customers spoke Mandarin</strong>. We put an English and Chinese language switch right beside “Book A Service” in the navigation.</p>
        <div className="relative mt-6 aspect-[6/1] sm:aspect-[14/1] overflow-hidden rounded-md">
          <img src={story.hero} alt="Homepage navigation with the language switch next to Book A Service" className="absolute left-1/2 top-1/2 w-[475%] max-w-none -translate-x-[58.5%] -translate-y-[22.5%] sm:w-[232%] sm:-translate-x-1/2" />
        </div>
      </CaseSection>

      <CaseSection title={booking.title}>
        <p>{booking.text}</p>
        {comparison && <CaseFigure {...comparison} caption={booking.inlineCaption} />}
      </CaseSection>
      <CaseSection title={impact.title}>
        <p>{impact.text}</p>
      </CaseSection>
    </article>
  )
}
