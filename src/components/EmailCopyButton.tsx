import { IconMail } from './Icons'
import { useEmailCopy } from './useEmailCopy'

export const EmailCopyButton = () => {
  const { emailAddress, emailCopied, handleCopyEmail } = useEmailCopy()

  return (
    <button
      className={`inline-flex h-11 min-w-11 items-center overflow-hidden rounded-[6px] border-0 tracking-[-0.02em] text-ink transition-[max-width,color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [&_svg]:shrink-0 ${
        emailCopied ? 'max-w-11 justify-center md:max-w-[380px] md:px-2' : 'max-w-11 hover:text-[color:var(--hover-text)]'
      }`}
      type="button"
      aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
      aria-live="polite"
      onClick={handleCopyEmail}
    >
      <span className={emailCopied ? 'hidden md:inline-flex' : 'inline-flex min-w-11 justify-center'}>
        <IconMail />
      </span>
      <span
        className={`pointer-events-none whitespace-nowrap text-small font-normal transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:pl-2 md:text-caption ${
          emailCopied
            ? 'translate-x-0 opacity-100'
            : 'translate-x-1 opacity-0'
        }`}
      >
        <span className="md:hidden">copied!</span>
        <span className="hidden md:inline">
          <span className="text-secondary">copied to clipboard:</span> {emailAddress}
        </span>
      </span>
    </button>
  )
}
