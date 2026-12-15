const backToTop = () => {
  document.getElementById('home-link')?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export const Footer = () => (
  <footer className="site-container mt-10 md:mt-12 flex flex-wrap items-center justify-between gap-1 max-[400px]:flex-col border-t border-divider py-4 text-caption text-ink">
    <span>nice to meet you or welcome back!</span>
    <button
      type="button"
      className="min-h-11 underline-offset-4 hover:text-[color:var(--hover-text)] hover:underline focus-visible:underline"
      onClick={backToTop}
    >
      back to top <span aria-hidden="true">↑</span>
    </button>
  </footer>
)
