import { useRef, useState } from 'react'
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
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<(typeof prints)[number] | null>(null)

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
            onClick={() => {
              setSelected(photo)
              dialog.current?.showModal()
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
      <dialog
        className="diary-preview"
        ref={dialog}
        aria-label={selected?.caption}
        onClose={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <button type="button" className="block w-full cursor-zoom-out" aria-label="Close photo" onClick={() => dialog.current?.close()}>
          {selected && <img src={selected.src} alt={selected.caption} />}
          <span className="block py-2 text-center">{selected?.caption}</span>
        </button>
      </dialog>
    </section>
  )
}
