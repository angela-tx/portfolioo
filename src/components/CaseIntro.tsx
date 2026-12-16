import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectStory } from '../types'
import { CaseFigure, CaseLink, CaseStat, LinkedCopy } from './CaseParts'

type CaseIntroProps = {
  story: ProjectStory
  name: string
  compactTitle?: boolean
  result?: ReactNode
  resultLabel?: string
  stacked?: boolean
  children?: ReactNode
} & (
  | { media: ReactNode }
  | { alt: string; size: [number, number]; coverClassName?: string }
)

export function CaseIntro(props: CaseIntroProps) {
  const { story, name, result, resultLabel, stacked, children } = props
  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <header className="flex flex-col items-start gap-5">
        <Link to="/work" className="inline-flex min-h-11 items-center text-caption leading-5 text-muted hover:text-[color:var(--hover-text)] hover:underline">← all projects</Link>
        <h1 className={props.compactTitle
          ? 'text-balance text-[clamp(32px,6.5vw,52px)] leading-[1.1]'
          : 'text-[clamp(44px,7vw,72px)] leading-[1.05]'}>{name}</h1>
        <div className="flex min-h-11 flex-wrap items-center gap-x-5 text-supporting text-muted">
          <span className="sm:mr-3">{story.meta.year}</span>
          {story.meta.links.map(link => <CaseLink key={link.url} link={link} metadata />)}
        </div>
      </header>

      <div className={result ? 'grid items-start gap-4 min-[360px]:grid-cols-[minmax(7rem,7fr)_minmax(0,13fr)] sm:grid-cols-[minmax(16rem,1fr)_2fr] sm:gap-10' : undefined}>
        {result && (
          <div>
            <CaseStat value={result} unit={resultLabel} stacked={stacked} />
            {children}
          </div>
        )}
        <div>
          {result && <h2 className="case-heading">tl;dr</h2>}
          <p className={result ? "whitespace-pre-line max-sm:text-caption" : "whitespace-pre-line"}><LinkedCopy text={story.summary} link={story.summaryLink} /></p>
        </div>
      </div>
      {'media' in props ? props.media : (
        <CaseFigure src={story.hero} alt={props.alt} size={props.size} crop={props.coverClassName} eager />
      )}
    </div>
  )
}
