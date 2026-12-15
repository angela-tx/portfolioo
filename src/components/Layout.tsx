import { Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useLayoutEffect, type MouseEvent } from 'react'
import { linkedInUrl, navItems } from '../data'
import { Footer } from './Footer'
import { IconLinkedIn } from './Icons'
import { EmailCopyButton } from './EmailCopyButton'

export const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return

    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  useLayoutEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Angela Huang',
      '/about': 'About Me | Angela Huang',
      '/work': 'Work | Angela Huang',
    }
    document.title = titles[pathname] ?? 'Angela Huang | Portfolio'
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="min-h-screen bg-white text-primary" data-page={pathname === '/' ? 'home' : undefined}>
      <a href="#main-content" className="sr-only focus:fixed focus:left-3 focus:top-3 focus:z-30 focus:bg-white focus:p-3 focus:not-sr-only">
        Skip to content
      </a>
      <Header pathname={pathname} />
      <main id="main-content" tabIndex={-1} className="site-container flex flex-col pt-7 md:pt-16">
        <div key={pathname} className="animate-page">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

const Header = ({ pathname }: { pathname: string }) => {
  const scrollIfCurrent = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (pathname !== event.currentTarget.pathname) return

    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md">
      <div className="site-container relative flex items-center justify-between py-3">
        <Link
          id="home-link"
          className="wing-link relative inline-flex size-11 items-center"
          to="/"
          aria-label={pathname === '/' ? 'Back to top' : 'Back to home'}
          onPointerUp={event => {
            if (event.pointerType === 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
            event.currentTarget.dataset.sparkle = 'true'
          }}
          onAnimationEnd={event => {
            if (event.animationName === 'wing-sparkle' && event.target === event.currentTarget.querySelector('path:last-child')) {
              delete event.currentTarget.dataset.sparkle
            }
          }}
          onClick={scrollIfCurrent}
        >
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" viewBox="0 0 44 44">
            <path strokeWidth="1.35" d="M39.6.4Q38.6 4.8 37.7 5.1L34 6.4Q37.6 7.1 38.1 8L38.9 13Q39.9 8.4 40.7 7.8L44.6 6.3Q40.7 5.7 40.3 4.6L39.6.4L39.1 2.4" />
            <path strokeWidth="1.5" d="M25.3-2.4L26 .5Q26.3 1.5 26.3 4M22.7 1.7Q24 1 29.1.3" />
          </svg>
        </Link>
        <nav className="flex items-center gap-[22px]" aria-label="Primary">
          <div className="flex items-center gap-3 max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2 max-[360px]:gap-2 sm:gap-[22px]">
            {navItems.map((item) => (
              <Link
                key={item.to}
                className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap text-supporting text-ink aria-[current=page]:text-[color:var(--hover-text)] aria-[current=page]:underline hover:text-[color:var(--hover-text)] focus-visible:underline max-[360px]:text-small"
                aria-current={pathname.startsWith(item.to) ? 'page' : undefined}
                to={item.to}
                onClick={scrollIfCurrent}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="inline-flex items-center max-[360px]:-mr-2">
            <a
              className="inline-flex size-11 items-center justify-center rounded-md text-ink hover:text-[color:var(--hover-text)]"
              href={linkedInUrl}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <IconLinkedIn />
            </a>
            <EmailCopyButton />
          </div>
        </nav>
      </div>
    </header>
  )
}
