import { useEffect, useRef, useState } from 'react'
import { IconMail } from './Icons'

const emailAddress = 'angelatxhuang@gmail.com'

export const EmailCopyButton = () => {
  const [emailCopied, setEmailCopied] = useState(false)
  const copyTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current)

    try {
      await navigator.clipboard.writeText(emailAddress)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = emailAddress
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setEmailCopied(true)
    copyTimeoutRef.current = window.setTimeout(() => setEmailCopied(false), 2200)
  }

  return (
    <button
      className={`inline-flex h-[33px] items-center overflow-hidden rounded-[6px] border-0 px-2 font-body tracking-[-0.02em] text-ink transition-[max-width,color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&_svg]:shrink-0 ${
        emailCopied ? 'max-w-[64px] max-[360px]:max-w-[54px] max-[360px]:px-1 bg-accent-soft md:max-w-[380px]' : 'max-w-[33px] hover:text-accent'
      }`}
      type="button"
      aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
      aria-live="polite"
      onClick={handleCopyEmail}
    >
      <span className={emailCopied ? 'hidden md:inline-flex' : 'inline-flex'}>
        <IconMail />
      </span>
      <span
        className={`pointer-events-none whitespace-nowrap text-[13px] font-normal transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:pl-2 md:text-[14px] ${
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
