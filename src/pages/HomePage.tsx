import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredProjects, experiences, community } from '../data'
import { ProjectCard } from '../components/ProjectCard'
import { PhotoStamp, type Preview } from '../components/PhotoStamp'
import { HomeCursorTrail } from '../components/HomeCursorTrail'
import { TimelineSection } from '../components/TimelineSection'

const Introduction = () => {
  const [preview, setPreview] = useState<Preview | null>(null)

  const previewText = (name: Preview) => (
    <span
      tabIndex={0}
      className="cursor-default whitespace-nowrap photo-preview-text"
      aria-controls="intro-photos"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setPreview(name)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setPreview(null)
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) setPreview(name)
      }}
      onBlur={() => setPreview((current) => current === name ? null : current)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setPreview(null)
      }}
    >
      {name}
    </span>
  )

  return (
    <section className="grid gap-5">
      <div className="grid w-full items-start gap-5 md:grid-cols-[minmax(0,1fr)_40%] md:gap-6 lg:grid-cols-[minmax(0,1fr)_372px] lg:gap-[26px]">
        <div className="page-intro">
          <h1
            className="animate-fade-in-up"
            style={{ animationDelay: '40ms' }}
          >
            hi, i&apos;m angela!
          </h1>
          <p className="md:text-balance animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            I’m a storyteller who likes turning <span className="sakura-highlight whitespace-nowrap" data-active={preview === 'experiences'}>
              ideas<span className="sr-only"> into </span>
              <span aria-hidden="true" className="mx-1">→</span>
              {previewText('experiences')}
            </span>{' '}<br className="hidden md:block" />
            and <span className="max-md:whitespace-nowrap">products people</span>{' '}<br className="md:hidden" />connect with.
            Outside of work, you can find{' '}<br className="md:hidden" />me on a {previewText('mountain')} or in the{' '}
            {previewText('dance studio')}.
          </p>
        </div>
        <PhotoStamp preview={preview} />
      </div>
    </section>
  )
}

export const HomePage = () => (
  <div className="page-sections">
    <HomeCursorTrail />
    <Introduction />

    <TimelineSection items={experiences} title="experience" />

    <section className="flex flex-col gap-5 md:gap-6">
      <div className="ruled-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2>featured projects</h2>
          <Link className="inline-flex min-h-11 items-center font-body text-caption text-primary hover:text-[color:var(--hover-text)] sm:text-body" to="/work">
            view all
          </Link>
        </div>
        <div className="bg-divider relative h-[1px] w-full flex-none overflow-hidden" />
      </div>
      <div className="project-grid animate-page">
        {featuredProjects.slice(0, 2).map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>

    <TimelineSection items={community} title="community" />
  </div>
)
