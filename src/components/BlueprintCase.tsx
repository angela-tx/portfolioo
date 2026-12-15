import { CaseFigure, CaseSection, LinkedCopy } from './CaseParts'
import { CaseBullets } from './CaseBullets'
import { useRef, useState } from 'react'
import type { ProjectStory } from '../types'
import { CaseIntro } from './CaseIntro'

const BlueprintRecap = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  const play = async () => {
    const video = videoRef.current
    if (!video) return
    video.focus({ preventScroll: true })
    try {
      await video.play()
    } catch {
      // Leave native controls available if the browser blocks scripted playback.
      setStarted(true)
    }
  }

  return (
    <CaseFigure caption={
      <>
        Conference recap video
        {failed && (
          <span role="alert" className="mt-2 block">
            Video unavailable. <a className="inline-link" href="/blueprint-closing.mp4">Open the video directly</a>
          </span>
        )}
      </>
    }>
      <div className="relative aspect-video overflow-hidden rounded-md bg-ink">
        <video
          ref={videoRef}
          className="block h-full w-full object-contain"
          src="/blueprint-closing.mp4"
          poster="/project-blueprint.webp"
          aria-label="BluePrint conference recap"
          preload="metadata"
          playsInline
          controls={started}
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          tabIndex={started ? 0 : -1}
          onPlay={() => setStarted(true)}
          onError={() => setFailed(true)}
        />
        {!started && !failed && (
          <button
            type="button"
            onClick={play}
            aria-label="Play BluePrint conference recap"
            className="group absolute inset-0 grid place-items-center focus-visible:outline-offset-[-4px]"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-ink/95 text-white ring-1 ring-white/70 transition-colors group-hover:bg-title group-focus-visible:ring-4 sm:h-16 sm:w-16">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5L19 12L7 19.5Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </CaseFigure>
  )
}

export function BlueprintCase({ story }: { story: ProjectStory }) {
  return (
    <article className="case-study">
      <CaseIntro
        story={story}
        name="BluePrint"
        result="380+"
        resultLabel="Attendee registrations"
        stacked
        media={<BlueprintRecap />}
      >
        <CaseBullets items={['100+ partners', '$13,000 in sponsorships', '1.3M+ social media impressions']} intro />
      </CaseIntro>

      {story.sections.map(section => section.inlineVisual ? (
        <CaseFigure key={section.title} {...section.inlineVisual} caption={section.inlineCaption} />
      ) : (
        <CaseSection key={section.title} title={section.title}>
          <p>{section.text}</p>
          {section.bullets && (
            <CaseBullets items={section.bullets} />
          )}
          {section.closing && <p><LinkedCopy text={section.closing} link={section.link} /></p>}
        </CaseSection>
      ))}

      <div className="grid gap-6">
        {story.gallery?.map(image => (
          <CaseFigure key={image.src} {...image} caption={image.alt} />
        ))}
      </div>
    </article>
  )
}
