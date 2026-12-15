import { Link } from 'react-router-dom'
import type { FeaturedProject } from '../types'
import { projectCardContent } from '../data/projectCardContent'

export function ProjectCard({ project }: { project: FeaturedProject }) {
  const card = projectCardContent[project.id]
  return (
    <Link
      className="group flex flex-col gap-2 sm:gap-3 sm:pb-4"
      to={`/work/${project.id}`}
    >
      <div className="project-thumbnail overflow-hidden">
        <img className="aspect-video w-full object-cover transition-opacity duration-200 group-hover:opacity-[.92] group-focus-visible:opacity-[.92]"
          src={project.image} alt="" loading="lazy" />
      </div>
      <h3 className="sm:mt-[2px] sm:px-1 font-body text-caption sm:text-body font-normal leading-[1.4] text-primary sm:leading-[1.6]">
        <span className="project-name mr-1.5">{card?.name ?? project.title}</span>{' '}
        {card && <span className="text-muted">{card.summary}</span>}
      </h3>
    </Link>
  )
}
