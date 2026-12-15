import { Link } from 'react-router-dom'
import type { FeaturedProject } from '../types'
import { projectCardContent } from '../data/projectCardContent'

function SupportingIcon({ type = 'trophy' }: { type?: 'trophy' | 'folder' | 'suitcase' }) {
  const path = {
    trophy: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z',
    folder: 'M3 6.5h6l2 2h10v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5Zm0 0V6a2 2 0 0 1 2-2h4l2 2.5',
    suitcase: 'M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm-2 6h20M9.5 12v2h5v-2',
  }[type]

  return (
    <svg
      className="h-[14px] w-[14px] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d={path} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ProjectTitle({ title }: { title: string }) {
  const split = title.indexOf(': ')
  if (split < 0) return title

  return (
    <>
      <span className="project-name">{title.slice(0, split + 1)}</span>{' '}
      <span className="project-summary">{title.slice(split + 2)}</span>
    </>
  )
}

export function ProjectCard({ project, animate = true }: { project: FeaturedProject; animate?: boolean }) {
  const { title, accolade, icon } = projectCardContent[project.id] ?? { title: project.title }
  return (
    <Link
      className={`group flex flex-col gap-2 sm:gap-3 ${animate ? 'animate-fade-in-up' : ''}`}
      to={`/work/${project.id}`}
    >
      <div className="project-thumbnail overflow-hidden">
        <img className="aspect-video w-full object-cover transition-opacity duration-300 group-hover:opacity-85"
          src={project.image} alt="" loading="lazy" />
      </div>
      <div className="project-details pb-3 sm:px-1 sm:pb-4">
        <h3 className="mb-[6px] mt-[2px] font-body text-supporting leading-[1.4] text-primary transition-colors duration-300 group-hover:text-[color:var(--hover-text)] sm:text-[18px] sm:leading-[1.6]">
          <ProjectTitle title={title} />
        </h3>
        {accolade && (
          <p className="inline-flex items-start gap-1 meta-label leading-[1.4] [&>svg]:mt-[calc((1lh-14px)/2)] sm:gap-2 sm:leading-[1.6]">
            <SupportingIcon type={icon} />
            <span>{accolade}</span>
          </p>
        )}
      </div>
    </Link>
  )
}
