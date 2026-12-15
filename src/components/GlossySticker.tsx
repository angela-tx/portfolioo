import { useId, type PointerEvent } from 'react'

type StickerProps = {
  className: string
  label?: string
  src: string
  viewBox: string
  width: number
  height: number
  contour?: string
  border?: number
}

// Measure the stationary wrapper so the sticker's tilt never feeds back into its own offsets.
function followPointer(event: PointerEvent<HTMLSpanElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { currentTarget, clientX, clientY } = event
  const box = currentTarget.getBoundingClientRect()
  const x = (clientX - box.left) / box.width - 0.5
  const y = (clientY - box.top) / box.height - 0.5
  currentTarget.style.setProperty('--pitch', `${-y * 26}deg`)
  currentTarget.style.setProperty('--yaw', `${x * 30}deg`)

  // Crossfade broad washes of light on the edges lifted toward the viewer.
  const strength = 2 / Math.max(1, 2 * Math.hypot(x, y))
  currentTarget.style.setProperty('--light-left', String(Math.max(0, x * strength)))
  currentTarget.style.setProperty('--light-right', String(Math.max(0, -x * strength)))
  currentTarget.style.setProperty('--light-top', String(Math.max(0, y * strength)))
  currentTarget.style.setProperty('--light-bottom', String(Math.max(0, -y * strength)))
}

export function GlossySticker({ className, label, src, viewBox, width, height, contour, border }: StickerProps) {
  const id = useId()
  const [left, top, w, h] = viewBox.split(' ').map(Number)

  return (
    <span
      className={`glossy-sticker ${className}`}
      aria-hidden={!label}
      role={label ? 'img' : undefined}
      aria-label={label}
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
    >
      <svg viewBox={viewBox} aria-hidden="true">
        <defs>
          {contour && <clipPath id={id + '-cut'}><path d={contour} /></clipPath>}
          <image id={id + '-photo'} href={src} width={width} height={height}
            clipPath={contour ? `url(#${id}-cut)` : undefined} />
          <mask id={id + '-mask'} style={{ maskType: "alpha" }}>
            <use href={`#${id}-photo`} />
          </mask>
          <linearGradient id={id + '-wash'} x2="70%">
            <stop stopColor="white" />
            <stop offset=".35" stopColor="white" stopOpacity=".72" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={id + '-light'} maskUnits="userSpaceOnUse" x={left} y={top} width={w} height={h}>
            <g transform={`translate(${left} ${top}) scale(${w} ${h})`} fill={`url(#${id}-wash)`}>
              <rect width="1" height="1" style={{ opacity: 'var(--light-left, 0)' }} />
              <rect width="1" height="1" transform="rotate(180 .5 .5)" style={{ opacity: 'var(--light-right, 0)' }} />
              <rect width="1" height="1" transform="rotate(90 .5 .5)" style={{ opacity: 'var(--light-top, 0)' }} />
              <rect width="1" height="1" transform="rotate(-90 .5 .5)" style={{ opacity: 'var(--light-bottom, 0)' }} />
            </g>
          </mask>
        </defs>
        {border && <path d={contour} fill="white" stroke="white" strokeWidth={border} strokeLinejoin="round" />}
        <use href={`#${id}-photo`} />
        <g className="sticker-gloss" mask={`url(#${id}-mask)`}>
          <g mask={`url(#${id}-light)`}>
            <rect x={left} y={top} width={w} height={h} fill="white" opacity=".19" />
            <image href="/prints/paper.svg" x={left} y={top} width={w} height={h} preserveAspectRatio="none" opacity=".5" />
          </g>
        </g>
      </svg>
    </span>
  )
}
