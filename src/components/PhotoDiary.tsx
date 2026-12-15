import { useLayoutEffect, useRef, useState } from 'react'
import './PhotoDiary.css'

const prints = [
  { src: '/prints/commerce-night.webp', caption: 'commerce night', tape: 'check', sticker: '04-orbit' },
  { src: '/prints/spikeball-summer.webp', caption: 'the summer i played spikeball', sticker: '02-moon-dust' },
  { src: '/prints/cafe.webp', caption: 'matcha for two', tape: 'lilac' },
  { src: '/prints/chengdu-hot-pot.webp', caption: 'chengdu hot pot', sticker: '01-wish', crop: 'scale-[1.32] origin-[50%_73%]' },
  { src: '/prints/ubc-in-bloom.webp', caption: 'ubc in bloom 🌸', tape: 'blue' },
  { src: '/prints/pre-show.webp', caption: 'pre-show!!' },
]

export function PhotoDiary() {
  const [selected, setSelected] = useState<(typeof prints)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  return (
    <section id="photo-diary" aria-labelledby="diary-title">
      <h2 id="diary-title">gallery</h2>
      <div className="diary">
        {prints.map((photo) => (
          <button
            type="button"
            key={photo.src}
            className="diary-print"
            aria-label={`Enlarge photo — ${photo.caption}`}
            aria-haspopup="dialog"
            onClick={event => {
              // Give Safari a specific focus target to restore when the dialog closes.
              event.currentTarget.focus({ preventScroll: true })
              setSelected(photo)
            }}
          >
            <span className="diary-frame" data-tape={photo.tape}>
              <span className="block h-full overflow-hidden">
                <img className={`diary-photo ${photo.crop ?? ''}`} src={photo.src} alt="" loading="lazy" />
              </span>
            </span>
            {photo.sticker && <img className="diary-sticker" src={`/marks/${photo.sticker}.svg`} alt="" />}
          </button>
        ))}
        <span className="diary-note">bits n pieces</span>
      </div>
      {selected && (
        <dialog
          className="diary-preview"
          ref={dialog}
          aria-label={selected.caption}
          onClose={() => setSelected(null)}
          onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}>
            <img src={selected.src} alt={selected.caption} />
            <span className="block py-2 text-center">{selected.caption}</span>
          </button>
        </dialog>
      )}
    </section>
  )
}
