import { useEffect, useRef, useState } from 'react'

const emailAddress = 'angelatxhuang@gmail.com'

export const useEmailCopy = () => {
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
      const copied = document.execCommand('copy')
      document.body.removeChild(textarea)
      if (!copied) {
        window.location.href = `mailto:${emailAddress}`
        return
      }
    }

    setEmailCopied(true)
    copyTimeoutRef.current = window.setTimeout(() => setEmailCopied(false), 2200)
  }

  return { emailAddress, emailCopied, handleCopyEmail }
}
