type ContactSectionProps = {
  showCoffee?: boolean
}

export const ContactSection = ({ showCoffee = false }: ContactSectionProps) => (
  <section className="flex flex-col gap-6" id="contact">
    <div className="bg-[#f7fafc] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.82),0_14px_34px_rgba(72,96,120,0.1)] backdrop-blur-[16px] supports-[backdrop-filter:blur(1px)]:bg-white/[0.55] sm:p-8">
      <div className={`flex flex-col gap-1.5 ${showCoffee ? 'relative pr-[72px] sm:pr-28' : ''}`}>
        <h2 className="text-[26px] leading-[1.15] text-title sm:text-[30px]">
          Let&apos;s connect!
        </h2>
        <p className="font-body text-[14px] leading-[1.6] text-secondary sm:text-[15px]">
          My inbox and LinkedIn DMs are always open, let&apos;s grab coffee sometime (๑ᵔ⤙ᵔ๑)
        </p>
        {showCoffee && (
          <svg
            aria-hidden="true"
            viewBox="155 407 364 496"
            className="absolute right-1 top-1/2 w-14 -translate-y-1/2 rotate-[9deg] drop-shadow-[0_2px_2px_#34476938] sm:right-5 sm:w-[76px]"
          >
            <defs>
              <path id="iced-coffee" d="M184 482Q184 469 230 461L245 445Q250 439 260 444L279 452L322 437Q333 432 341 450L352 441L373 435Q379 434 426 459Q491 467 490 483Q490 491 474 496L470 531L465 539L436 788L426 851C424 882 250 883 248 851L236 786L208 537L201 503L200 497Q184 491 184 482Z" />
              <clipPath id="coffee-cutout"><use href="#iced-coffee" /></clipPath>
            </defs>
            <use href="#iced-coffee" fill="white" stroke="white" strokeWidth="48" strokeLinejoin="round" />
            <image href="/stickers/iced-coffee.jpeg" width="675" height="1200" clipPath="url(#coffee-cutout)" />
          </svg>
        )}
      </div>
    </div>
  </section>
)
