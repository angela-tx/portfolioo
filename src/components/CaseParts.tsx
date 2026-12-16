import type { ReactNode } from 'react'
import type { LinkItem } from '../types'

type Content = { children: ReactNode }

export function CaseSection({ title, children }: Content & { title: string }) {
  return (
    <section>
      <h2 className="case-heading">{title}</h2>
      {children}
    </section>
  )
}

export function CaseSplit({ children, wideText = false }: Content & { wideText?: boolean }) {
  const columns = wideText ? 'items-start md:grid-cols-[3fr_2fr]' : 'items-center md:grid-cols-2'
  return <div className={`grid gap-6 md:gap-10 ${columns}`}>{children}</div>
}

export function CaseStat({ value, unit, stacked }: {
  value: ReactNode
  unit?: string
  stacked?: boolean
}) {
  return (
    <p className="font-display text-[38px] leading-none text-title sm:text-[60px]">
      {value}{' '}
      {unit && <span className={`text-[22px] sm:text-[32px] min-[360px]:max-sm:mt-1 min-[360px]:max-sm:block ${stacked ? 'mt-1 block' : ''}`}>{unit}</span>}
    </p>
  )
}

export function CaseQuote({ children }: Content) {
  return <blockquote className="border-l-2 border-divider pl-5 italic text-ink">{children}</blockquote>
}

type FigureProps = {
  caption?: ReactNode
  className?: string
} & (
  | { children: ReactNode }
  | { src: string; alt: string; size?: [number, number]; crop?: string; eager?: boolean }
)

export function CaseFigure(props: FigureProps) {
  return (
    <figure className={props.className}>
      {'children' in props ? props.children : (
        <img src={props.src} alt={props.alt} width={props.size?.[0]} height={props.size?.[1]}
          className={`w-full rounded-md ${props.crop ?? ''}`} loading={props.eager ? 'eager' : 'lazy'} />
      )}
      {props.caption && <figcaption className="mt-3 text-small leading-5 text-muted sm:text-caption">{props.caption}</figcaption>}
    </figure>
  )
}

export function CaseLink({ link, metadata = false }: { link: LinkItem; metadata?: boolean }) {
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer"
      className={metadata ? 'inline-link inline-flex min-h-11 items-center' : 'inline-link'}>
      <span>{link.label}{metadata && <span aria-hidden="true"> ↗</span>}</span>
    </a>
  )
}

export function LinkedCopy({ text, link }: { text: string; link?: LinkItem }) {
  const index = link ? text.indexOf(link.label) : -1
  if (!link || index < 0) return text
  return <>{text.slice(0, index)}<CaseLink link={link} />{text.slice(index + link.label.length)}</>
}
