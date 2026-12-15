import { Link } from 'react-router-dom'
import type { ExperienceItem } from '../types'

type TimelineSectionProps = {
  className?: string
  emphasizeMobileMarkers?: boolean
  items: ExperienceItem[]
  showTimeline?: boolean
  title: string
}

export const TimelineSection = ({
  className = '',
  emphasizeMobileMarkers = false,
  items,
  showTimeline = true,
  title,
}: TimelineSectionProps) => (
  <section className={`flex flex-col gap-5 ${className}`}>
    <div className="ruled-heading">
      <h2>{title}</h2>
      <div className="h-[1px] w-full bg-divider" />
    </div>
    <div className="relative flex flex-col">
      {showTimeline ? (
        <span
          className={`absolute bottom-1 top-1 w-px bg-divider ${
            emphasizeMobileMarkers ? 'left-[9px] md:left-[7px]' : 'left-[7px]'
          }`}
          aria-hidden="true"
        />
      ) : null}
      {items.map((item, index) => {
        const company = item.company ?? item.role.split('@')[1]?.trim() ?? ''
        const roleText = item.role.split('@')[0]?.trim() || item.role
        const [role, ...contextParts] = roleText.split('|')
        const roleContext = contextParts.join('|').trim()
        const content = (
          <article
            className={`group relative grid items-start gap-x-3 py-3.5 animate-fade-in-up md:items-center ${
              showTimeline
                ? emphasizeMobileMarkers
                  ? 'grid-cols-[20px_6px_minmax(0,1fr)] md:grid-cols-[16px_6px_minmax(0,1fr)_auto]'
                  : 'grid-cols-[16px_6px_minmax(0,1fr)] md:grid-cols-[16px_6px_minmax(0,1fr)_auto]'
                : 'grid-cols-[34px_minmax(0,1fr)] md:grid-cols-[34px_minmax(0,1fr)_auto]'
            }`}
            style={{ animationDelay: `${150 + index * 40}ms` }}
          >
            <span
              className="absolute inset-x-0 inset-y-1 rounded-[6px] bg-transparent transition-colors duration-150 md:col-[-3/-1] md:-inset-x-1.5 md:group-hover:bg-[var(--hover-surface)] md:group-focus-within:bg-[var(--hover-surface)]"
              aria-hidden="true"
            />
            {showTimeline ? (
              <div className="relative flex justify-center pt-[2px]">
                <span
                  className={`shrink-0 bg-white leading-none text-accent ${
                    emphasizeMobileMarkers ? 'text-[20px] md:text-[16px]' : 'text-[16px]'
                  }`}
                  aria-hidden="true"
                >
                  ✦
                </span>
              </div>
            ) : null}
            <div
              className={`relative flex h-8 items-center justify-center self-center ${showTimeline ? 'w-[6px]' : 'w-[34px]'}`}
              aria-hidden="true"
            >
              {item.logo ? <img className="max-h-6 max-w-8 object-contain" src={item.logo} alt="" /> : null}
            </div>
            <div className="relative flex min-w-0 flex-col gap-0.5 px-2">
              <span className="meta-label">
                {company || 'Independent'}
              </span>
              <span className="text-supporting font-normal tracking-[-0.01em] text-primary sm:text-body">
                {role.trim()}
                {roleContext ? <span className="text-muted"> | {roleContext}</span> : null}
              </span>
            </div>
            <div
              className={`relative mt-1 flex items-center justify-self-start gap-2 px-2 md:mt-0 md:justify-self-end ${
                showTimeline ? 'col-start-3 md:col-start-4' : 'col-start-2 md:col-start-3'
              }`}
            >
              <span className="whitespace-nowrap text-left text-small text-muted md:text-right">{item.dates}</span>
              {item.link ? (
                <span className="text-small text-muted transition-transform duration-200 md:motion-safe:-translate-x-0.5 md:motion-safe:group-hover:translate-x-0" aria-hidden="true">
                  ↗
                </span>
              ) : null}
            </div>
          </article>
        )
        const linkClassName =
          'block rounded-[6px]'

        if (item.link?.startsWith('/')) {
          return (
            <Link className={linkClassName} key={item.role} to={item.link}>
              {content}
            </Link>
          )
        }

        return item.link ? (
          <a className={linkClassName} href={item.link} key={item.role} target="_blank" rel="noreferrer">
            {content}
          </a>
        ) : (
          <div key={item.role}>{content}</div>
        )
      })}
    </div>
  </section>
)
