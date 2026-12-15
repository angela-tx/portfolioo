import { GlossySticker } from '../components/GlossySticker'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HomeCursorTrail } from '../components/HomeCursorTrail'
import { ContactSection } from '../components/ContactSection'
import { PhotoDiary } from '../components/PhotoDiary'
import { hikes } from '../data'
import type { AboutGalleryItem } from '../types'
import './AboutPage.css'

const stickers = [
  {
    id: 'sony', label: 'Silver Sony digicam',
    viewBox: '57 444 628 420', width: 736, height: 1308,
  },
  {
    id: 'spider-gwen', label: 'Spider-Gwen LEGO minifigure',
    viewBox: '201 25 275 415', width: 736, height: 452,
    contour: 'M324 166C311 142 313 62 348 40Q384 10 419 44C442 66 447 138 432 165L428 174Q449 169 456 191L474 228L470 268L463 281Q486 305 468 317Q458 322 450 304L464 395L442 439L379 432L378 425L356 435L296 428L297 398L306 393L308 346Q300 325 308 302L303 300L303 281L298 280L300 259L289 269Q288 301 273 303L247 384L222 382L202 275L238 172L261 173L266 185L273 232L302 181Q309 171 324 166Z',
  },
  {
    id: 'heytea', label: 'HeyTea Coconut Mango Blue',
    viewBox: '180 133 194 356', width: 550, height: 550,
    contour: 'M191 201C146 120 399 109 364 199L331 470C330 494 225 494 223 469Z',
  },
  {
    id: 'gum', label: 'Jasmine Doublemint gum',
    viewBox: '75 252 273 320', width: 720, height: 720,
    contour: 'M76 268Q76 252 84 252L338 253Q347 254 347 268L346 565Q346 571 341 571H82Q77 571 77 565Z',
  },
]

const Portrait = () => {
  const [showPhoto, setShowPhoto] = useState(false)
  return (
    <button
      type="button"
      className="portrait portrait-surface"
      onContextMenu={event => event.preventDefault()}
      aria-label="Flip between a sprout figurine and my portrait"
      aria-pressed={showPhoto}
      onClick={() => setShowPhoto(!showPhoto)}
    >
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <filter id="sticker-outline" x="-25%" y="-25%" width="150%" height="150%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="5" />
            <feGaussianBlur stdDeviation="1.4" />
            <feComponentTransfer result="outline">
              <feFuncA type="linear" slope="4" intercept="-1.5" />
            </feComponentTransfer>
            <feFlood floodColor="white" />
            <feComposite in2="outline" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <GlossySticker
        className="portrait-drawing"
        label={showPhoto ? undefined : 'Seated green figurine with a sprout on its head'}
        src="/stickers/sprout.png"
        viewBox="254 115 227 492"
        width={736}
        height={736}
      />
      <img className="portrait-photo" src="/angela-portrait.jpg" alt="Angela Huang" aria-hidden={!showPhoto} draggable={false} />
    </button>
  )
}

const interests = [
  { label: 'going to concerts', note: ' (most recently Steve Lacy!)', photo: 'concert', alt: 'Angela in a packed concert arena' },
  { label: 'becoming MasterChef', photo: 'masterchef', alt: 'Gordon Ramsay in a white chef’s jacket', position: '50% 18%' },
  { label: 'traveling', photo: 'shanghai', alt: 'Shanghai skyscrapers and a blue-lit overpass seen from a car at night' },
  { label: 'pho', photo: 'pho', alt: 'Beef pho with fresh herbs and green onions' },
]

const Favourites = () => {
  const [preview, setPreview] = useState<string>()
  return (
    <section className="favourites">
      <div>
        <h2>currently into...</h2>
        <ul
          className="mt-5 grid w-fit cursor-default list-disc pl-5 marker:text-skyward"
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setPreview(undefined)
          }}
        >
          {interests.map(({ label, note, photo }) => (
            <li
              key={photo}
              className="py-1.5 first:pt-0 last:pb-0"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setPreview(photo)
              }}
            >
              <span
                tabIndex={0}
                className="photo-preview-text"
                aria-controls="interest-photos"
                onFocus={(event) => {
                  if (event.currentTarget.matches(':focus-visible')) setPreview(photo)
                }}
                onBlur={() => setPreview(current => current === photo ? undefined : current)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setPreview(undefined)
                }}
              >
                {label}
              </span>{note}
            </li>
          ))}
        </ul>
      </div>
      <div className="sticker-set">
        <div className="sticker-group" role="group" aria-label="Favourite things" aria-hidden={!!preview}>
          {stickers.map(({ id, ...sticker }) => (
            <GlossySticker
              key={id}
              {...sticker}
              className={`sticker sticker-${id}`}
              src={id === 'gum' ? '/stickers/gum.avif' : `/stickers/${id}.png`}
            />
          ))}
        </div>
        <div id="interest-photos" aria-live="polite">
          {interests.map(({ photo, alt, position }) => (
            <img key={photo} className="interest-photo" src={`/prints/${photo}.webp`}
              style={{ objectPosition: position }} alt={alt} aria-hidden={preview !== photo} />
          ))}
        </div>
      </div>
    </section>
  )
}

type HikingPrintProps = {
  hike: AboutGalleryItem
  flipped: boolean
  onFlip: () => void
}

const HikingPrint = ({ hike, flipped, onFlip }: HikingPrintProps) => {
  return (
    <button
      type="button"
      className="hiking-print"
      aria-label={flipped ? `${hike.name}, show photo` : `${hike.caption}, reveal hike name`}
      aria-pressed={flipped}
      onClick={onFlip}
    >
      <span className="print-front" aria-hidden={flipped}>
        <img className="aspect-square w-full object-cover" src={hike.image} alt="" loading="lazy" draggable={false} />
        <span>{hike.caption}</span>
      </span>
      <span className="print-back" aria-hidden={!flipped}>{hike.name}</span>
    </button>
  )
}

const PhotoRoll = () => {
  const roll = useRef<HTMLDivElement>(null)
  const [openImage, setOpenImage] = useState<string>()
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useLayoutEffect(() => {
    const strip = roll.current
    if (!strip) return
    const updateArrows = () => {
      setAtStart(strip.scrollLeft <= 1)
      setAtEnd(strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1)
    }
    updateArrows()
    const observer = new ResizeObserver(updateArrows)
    observer.observe(strip)
    strip.addEventListener('scroll', updateArrows)
    return () => {
      observer.disconnect()
      strip.removeEventListener('scroll', updateArrows)
    }
  }, [])

  useEffect(() => {
    if (!openImage) return

    const startY = window.scrollY
    const resetOnScroll = () => {
      // Ignore small adjustments while someone is reading the hike name.
      if (Math.abs(window.scrollY - startY) >= 120) {
        setOpenImage(undefined)
      }
    }

    window.addEventListener('scroll', resetOnScroll)
    return () => window.removeEventListener('scroll', resetOnScroll)
  }, [openImage])

  const move = (direction: number) => {
    const strip = roll.current
    if (!strip || strip.children.length < 2) return
    const [first, second] = strip.children
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
    strip.scrollBy({ left: direction * step })
  }

  return (
    <section aria-labelledby="mountains-title">
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2 id="mountains-title">mountains explored: {hikes.length}</h2>
        <div className="photo-controls ml-auto flex shrink-0 gap-1">
          <button type="button" aria-label="Previous photos" disabled={atStart} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next photos" disabled={atEnd} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div ref={roll} className="photo-roll" tabIndex={0} role="region" aria-label="Hiking photos">
        {hikes.map((hike) => (
          <HikingPrint
            key={hike.image}
            hike={hike}
            flipped={openImage === hike.image}
            onFlip={() => setOpenImage(current => current === hike.image ? undefined : hike.image)}
          />
        ))}
      </div>
    </section>
  )
}

export const AboutPage = () => {
  const page = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.replace('awaiting-entry', 'in-view')
        observer.unobserve(entry.target)
      }
    })
    page.current?.querySelectorAll('.sticker-set, .coffee-sticker').forEach(el => {
      el.classList.add('awaiting-entry')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={page} className="about page-sections">
      <HomeCursorTrail />
      <section className="about-intro">
        <div className="page-intro">
          <h1>behind the scenes</h1>
          <div className="grid gap-4">
            <p>
              I study Marketing and Business Technology Management @ UBC. I’m happiest working with people
              who challenge me to think bigger and trust me to make things happen!
            </p>
            <p>
              Life outside of work drives my ambition and makes me a better thinker.
              I like to find balance through building good community.
            </p>
          </div>
        </div>
        <Portrait />
      </section>
      <Favourites />
      <PhotoRoll />
      <PhotoDiary />
      <ContactSection />
    </div>
  )
}
