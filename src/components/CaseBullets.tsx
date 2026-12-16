type CaseBulletsProps = {
  items?: string[]
  intro?: boolean
  pinnedEvent?: string
}

export function CaseBullets({ items = [], intro = false, pinnedEvent }: CaseBulletsProps) {
  if (!items.length && !pinnedEvent) return null

  return (
    <ul role="list" className={`grid gap-2 font-body font-normal text-primary ${intro ? 'mt-4 text-caption max-sm:leading-5 max-sm:[&>li]:gap-1 sm:text-supporting' : ''}`}>
      {pinnedEvent && (
        <li className="flex gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[1lh] w-3.5 shrink-0" fill="currentColor">
            <path fillRule="evenodd" d="M8 15.5S2.5 10 2.5 6a5.5 5.5 0 1 1 11 0c0 4-5.5 9.5-5.5 9.5ZM8 4a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z" />
          </svg>
          <span>{pinnedEvent}</span>
        </li>
      )}
      {items.map(item => (
        <li key={item} className="flex gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[1lh] w-3.5 shrink-0" fill="currentColor">
            {intro ? (
              <path d="M8 1C9 6 10 7 15 8C10 9 9 10 8 15C7 10 6 9 1 8C6 7 7 6 8 1Z" />
            ) : (
              <circle cx="8" cy="8" r="2.75" />
            )}
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
