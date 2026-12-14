import { Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useLayoutEffect } from 'react'
import { navItems } from '../data'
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
    <div className="min-h-screen bg-white text-primary">
      <Header pathname={pathname} />
      <main className="site-container flex flex-col pt-7 md:pt-16">
        <div key={pathname} className="animate-page">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

const Header = ({ pathname }: { pathname: string }) => {
  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md">
      <div className="site-container flex items-center justify-between py-3">
        <Link id="home-link" className="inline-flex size-11 items-center text-[30px] leading-none" to="/" aria-label="Back to home">
          <img src="/marks/wing-it.svg" width="39" height="39" alt="" className="motion-safe:transition-transform motion-safe:hover:rotate-12" />
        </Link>
        <nav className="flex items-center gap-3 sm:gap-[22px]" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.to}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] text-ink underline-offset-4 aria-[current=page]:underline hover:underline focus-visible:underline max-[360px]:text-[13px]"
              aria-current={pathname.startsWith(item.to) ? 'page' : undefined}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
          <div className="inline-flex items-center">
            <a
              className="inline-flex rounded-md p-2 text-ink hover:text-accent"
              href="https://www.linkedin.com/in/angelatxhuang/"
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
