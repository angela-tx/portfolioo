import { allProjects } from '../data'
import { projectCardContent } from '../data/projectCardContent'
import { ProjectCard } from '../components/ProjectCard'
import { ContactSection } from '../components/ContactSection'
import { HomeCursorTrail } from '../components/HomeCursorTrail'

export const WorkPage = () => {
  return (
    <div className="page-sections">
      <HomeCursorTrail />
      <section className="page-intro gap-6 md:gap-8">
        <h1
          className="max-w-[760px] text-[clamp(46px,7vw,76px)] text-headline leading-[1.05] animate-fade-in-up"
          style={{ animationDelay: '40ms' }}
        >
          project portfolio
        </h1>
        <p
          className="max-w-[720px] text-balance font-body text-[16px] leading-[1.6] text-ink animate-fade-in-up sm:text-[17px]"
          style={{ animationDelay: '80ms' }}
        >
          Thanks for being here and building with me ^_^
        </p>
      </section>
      <section className="min-w-0">
        <h2 className="sr-only">Projects</h2>
        <div className="grid min-w-0 w-full grid-cols-1 gap-5 animate-fade-in-up sm:grid-cols-2">
          {allProjects.map((project) => {
            const cardContent = projectCardContent[project.id]

            return (
              <div key={project.id} className="min-w-0">
                <ProjectCard
                  project={project}
                  animate={false}
                  compactOnMobile
                  displayTitle={cardContent.title}
                  supportingLine={cardContent.accolade}
                  supportingIcon={cardContent.icon}
                  projectMetadataSupportingStyle
                  showCategory={false}
                  showDescription={false}
                />
              </div>
            )
          })}
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
