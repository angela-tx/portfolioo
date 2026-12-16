import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ExperienceItem } from '../types'

type TimelineSectionProps = {
  className?: string
  items: ExperienceItem[]
  title: string
}

export const TimelineSection = ({
  className = '',
  items,
  title,
}: TimelineSectionProps) => {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section className={`flex flex-col gap-5 ${className}`}>
      <div className="ruled-heading">
        <h2>{title}</h2>
        <div className="h-[1px] w-full bg-divider" />
      </div>
      <div>
        {items.map((item, index) => {
          const company = item.company ?? item.role.split('@')[1]?.trim() ?? ''
          const roleText = item.role.split('@')[0]?.trim() || item.role
          const [role, ...contextParts] = roleText.split('|')
          const roleContext = contextParts.join('|').trim()
          const expandedRole = expanded === item.role
          const content = (
            <article
              className="timeline-entry group relative grid grid-cols-[34px_minmax(0,1fr)] items-start gap-x-3 py-3 animate-fade-in-up"
              style={{ animationDuration: '280ms', animationDelay: `${index * 20}ms` }}
            >
              <span
                className="timeline-highlight absolute -inset-x-1.5 inset-y-1 col-[2/-1] rounded-[6px] bg-transparent transition-colors duration-150 group-hover:bg-[var(--hover-surface)]"
                aria-hidden="true"
              />
              <div className="relative flex h-[1.6rem] items-center max-md:row-span-3 max-md:self-center" aria-hidden="true">
                {item.logo ? (
                  <img className="experience-logo mx-auto size-6 object-contain" src={item.logo} alt="" />
                ) : (
                  <svg className="mx-auto size-6 fill-current text-accent md:size-4" viewBox="0 0 24 24">
                    <path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0Z" />
                  </svg>
                )}
              </div>
              <span className="relative min-w-0 pl-2 text-body text-primary">{company || 'Independent'}</span>
              <span className="relative col-start-2 min-w-0 px-2 text-body text-muted md:col-start-3 md:px-0">
                {role.trim()}
                {roleContext && (
                  <span className="previous-role text-caption leading-5" data-expanded={expandedRole}>
                    <span aria-hidden="true" className="mx-1.5">·</span>{roleContext}
                  </span>
                )}
              </span>
              <div className="relative col-start-2 mt-1 flex items-center gap-2 px-2 text-caption text-muted md:col-start-4 md:row-start-1 md:mt-0 md:justify-self-end md:leading-[1.6rem]">
                <span>{item.dates}</span>
                <span className="w-3.5 transition-transform duration-200 md:motion-safe:-translate-x-0.5 md:motion-safe:group-hover:translate-x-0" aria-hidden="true">
                  {item.link && '↗'}
                </span>
              </div>
            </article>
          )
          return (
            <div key={item.role} className="timeline-row relative">
              {item.link?.startsWith('/') ? (
                <Link className="timeline-link block rounded-[6px]" to={item.link}>{content}</Link>
              ) : item.link ? (
                <a className="timeline-link block rounded-[6px]" href={item.link} target="_blank" rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div tabIndex={roleContext ? 0 : undefined}>{content}</div>
              )}
              {roleContext && (
                <button
                  type="button"
                  className="role-toggle absolute -left-[5px] top-1/2 size-11 -translate-y-1/2"
                  aria-expanded={expandedRole}
                  aria-label={`Previous roles at ${company}`}
                  onClick={() => setExpanded(expandedRole ? null : item.role)}
                />
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
