import { allProjects } from '../data'
import { ProjectCard } from '../components/ProjectCard'
import { ContactSection } from '../components/ContactSection'
import { HomeCursorTrail } from '../components/HomeCursorTrail'

export const WorkPage = () => {
  return (
    <div className="page-sections">
      <HomeCursorTrail />
      <section className="page-intro">
        <h1
          className="max-w-[760px] animate-fade-in-up"
          style={{ animationDelay: '40ms' }}
        >
          project portfolio
        </h1>
        <p
          className="max-w-[720px] text-balance animate-fade-in-up"
          style={{ animationDelay: '80ms' }}
        >
          Thanks for being here and building with me ^_^
        </p>
      </section>
      <section className="min-w-0">
        <h2 className="sr-only">Projects</h2>
        <div className="project-grid animate-fade-in-up">
          {allProjects.map(project => (
            <ProjectCard key={project.id} project={project} animate={false} />
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
