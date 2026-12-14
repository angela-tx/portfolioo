import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredProjects, experiences, leadership } from '../data'
import { projectCardContent } from '../data/projectCardContent'
import { ProjectCard } from '../components/ProjectCard'
import { ContactSection } from '../components/ContactSection'
import { PhotoStamp, type Preview } from '../components/PhotoStamp'
import { HomeCursorTrail } from '../components/HomeCursorTrail'
import { TimelineSection } from '../components/TimelineSection'

const Introduction = () => {
  const [preview, setPreview] = useState<Preview | null>(null)

  const photoLink = (name: Preview) => (
    <button
      type="button"
      className="whitespace-nowrap text-link underline decoration-skyward underline-offset-4 hover:decoration-current"
      aria-label={`${name} — preview photo`}
      aria-controls="intro-photos"
      aria-pressed={preview === name}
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
      onClick={() => setPreview((current) => current === name ? null : name)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setPreview(null)
      }}
    >
      {name}
    </button>
  )

  return (
    <section className="grid gap-5">
      <div className="grid w-full items-start gap-5 md:grid-cols-[minmax(0,1fr)_40%] md:gap-6 lg:grid-cols-[minmax(0,1fr)_372px] lg:gap-[26px]">
        <div className="page-intro">
          <h1
            className="text-[clamp(46px,14vw,60px)] text-headline leading-[1.05] animate-fade-in-up sm:text-[clamp(64px,8vw,96px)]"
            style={{ animationDelay: '40ms' }}
          >
            hi, i&apos;m angela!
          </h1>
          <div className="flex flex-col gap-4 text-[16px] font-geist tracking-[-0.02em] leading-[1.6] sm:text-[17px]">
            <p className="text-ink text-balance animate-fade-in-up" style={{ animationDelay: '120ms' }}>
              I’m a storyteller who likes turning ideas into experiences and products people enjoy.
              Outside of work, you can find me on a {photoLink('mountain')} or in the{' '}
              <span className="whitespace-nowrap">{photoLink('dance studio')} ٩(ᵔᴗᵔ )و</span>
            </p>
          </div>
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

    <TimelineSection items={experiences} showTimeline={false} title="experience" />

    <section className="flex flex-col gap-5 md:gap-6">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[26px] leading-[1.2] sm:text-[30px] sm:leading-[1.6]">featured projects</h2>
          </div>
          <Link className="font-body text-[14px] text-primary underline-offset-4 hover:text-accent sm:text-[16px]" to="/work">
            view all
          </Link>
        </div>
        <div className="bg-divider relative h-[1px] w-full flex-none overflow-hidden" />
      </div>
      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        {featuredProjects.slice(0, 2).map((project) => {
          const cardContent = projectCardContent[project.id]

          return (
            <ProjectCard
              key={project.id}
              project={project}
              compactOnMobile
              displayTitle={cardContent.title}
              supportingLine={cardContent.accolade}
              supportingIcon={cardContent.icon}
              projectMetadataSupportingStyle
              showCategory={false}
              showDescription={false}
            />
          )
        })}
      </div>
    </section>

    <TimelineSection emphasizeMobileMarkers items={leadership} title="leadership" />

    <div>
      <ContactSection />
    </div>
  </div>
)
