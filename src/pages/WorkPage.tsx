import { useSearchParams } from 'react-router-dom'
import { allProjects } from '../data'
import { ProjectCard } from '../components/ProjectCard'
import { HomeCursorTrail } from '../components/HomeCursorTrail'

const filters = ['all', 'professional', 'projects'] as const

export const WorkPage = () => {
  const [params, setParams] = useSearchParams()
  const active = filters.find(filter => filter === params.get('filter')) ?? 'all'
  const projects = allProjects.filter(project =>
    active === 'all' || (project.category === 'Work' ? active === 'professional' : active === 'projects')
  )

  return (
    <div className="page-sections">
      <HomeCursorTrail />
      <div className="page-intro">
        <h1 className="max-w-[760px] animate-fade-in-up" style={{ animationDelay: '40ms' }}>
          project portfolio
        </h1>
      </div>
      <section className="min-w-0">
        <h2 className="sr-only">Projects</h2>
        <div role="group" aria-label="Filter work" className="mb-4 -ml-4 flex flex-wrap text-supporting">
          {filters.map(filter => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              aria-controls="work-grid"
              className="min-h-11 min-w-11 px-4 text-ink transition-colors hover:text-accent aria-pressed:text-accent aria-pressed:underline"
              onClick={() => setParams(previous => {
                const next = new URLSearchParams(previous)
                if (filter === 'all') next.delete('filter')
                else next.set('filter', filter)
                return next
              }, { replace: true })}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {projects.length} {projects.length === 1 ? 'result' : 'results'}
        </span>
        <div key={active} id="work-grid" className="project-grid animate-page">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}
