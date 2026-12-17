import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="flex flex-col items-center gap-5 py-16 text-center sm:py-24">
      <img src="/marks/01-wish.svg" alt="" width="72" height="72" className="-rotate-12" />
      <p className="text-caption text-muted">404 · page not found</p>
      <h1 className="text-balance text-[clamp(38px,6vw,64px)] leading-tight">you’ve wandered a little too far</h1>
      <Link to="/" className="inline-link inline-flex min-h-11 items-center">← back home</Link>
    </section>
  )
}
