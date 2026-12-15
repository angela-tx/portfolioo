import { linkedInUrl } from '../data'
import { useEmailCopy } from './useEmailCopy'
import { GlossySticker } from './GlossySticker'

export const ContactSection = () => {
  const { emailCopied, handleCopyEmail } = useEmailCopy()

  return (
    <section className="flex flex-col gap-6" id="contact">
      <div className="bg-[#f7fafc] p-4 sm:p-8">
        <div className="relative flex flex-col gap-1.5 pr-[72px] sm:pr-28">
          <div className="flex flex-wrap items-center gap-x-2">
            <h2>let&apos;s connect!</h2>
            <span role="status" className={`text-small text-link transition-opacity duration-200 ${emailCopied ? 'opacity-100' : 'opacity-0'}`}>
              {emailCopied && 'copied!'}
            </span>
          </div>
          <p className="font-body text-caption leading-[1.6] text-secondary sm:text-supporting">
            My{' '}
            <button type="button" className="inline-link" aria-label="inbox — copy email address" onClick={handleCopyEmail}>
              inbox
            </button>{' '}
            and{' '}
            <a className="inline-link" href={linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>{' '}
            DMs are always open, let&apos;s grab coffee sometime :)
          </p>
          <GlossySticker
            className="coffee-sticker absolute right-1 top-1/2 w-14 -translate-y-1/2 sm:right-5 sm:w-[76px]"
            src="/stickers/iced-coffee.jpeg"
            viewBox="155 407 364 496"
            width={675}
            height={1200}
            border={48}
            contour="M184 482Q184 469 230 461L245 445Q250 439 260 444L279 452L322 437Q333 432 341 450L352 441L373 435Q379 434 426 459Q491 467 490 483Q490 491 474 496L470 531L465 539L436 788L426 851C424 882 250 883 248 851L236 786L208 537L201 503L200 497Q184 491 184 482Z"
          />
        </div>
      </div>
    </section>
  )
}
