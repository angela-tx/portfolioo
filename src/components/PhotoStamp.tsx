import './PhotoStamp.css'

export type Preview = 'experiences' | 'mountain' | 'dance studio'

const photos = [
  { name: null, src: '/angela-umbrella.webp', alt: 'Angela Huang holding a clear umbrella on a rainy city street', position: '53% 32%' },
  { name: 'experiences', src: '/blueprint-mc-preview.jpg', alt: 'Angela emceeing the BluePrint conference on stage', position: '40% 70%' },
  { name: 'mountain', src: '/stawamus.webp', alt: 'Angela overlooking the mountains and water at Stawamus Chief', position: 'center 70%' },
  { name: 'dance studio', src: '/dance-team.webp', alt: 'Angela with her competitive dance team', position: 'center' },
]

export const PhotoStamp = ({ preview }: { preview: Preview | null }) => (
  <div className="photo-stamp portrait-surface" id="intro-photos" onContextMenu={event => event.preventDefault()}>
    <div className="stamp-paper">
      <div className="stamp-window">
        {photos.map(({ name, src, alt, position }) => (
          <img
            key={src}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-200 aria-hidden:opacity-0"
            style={{ objectPosition: position }}
            src={src}
            alt={alt}
            aria-hidden={preview !== name}
            draggable={false}
          />
        ))}
      </div>
    </div>
  </div>
)
