import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import ProjectImage from './ProjectImage'
import { about } from '../data/about'
import { site } from '../data/site'
import '../styles/idcard.css'

type Pose = { x: number; y: number; r: number }

const REST: Pose = { x: 0, y: 0, r: 0 }
/** Movement below this many pixels counts as a click, not a drag. */
const CLICK_SLOP = 6

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * A lanyard ID card in the hero. Drag it to swing and move it; it drops back
 * to rest on release. A click (or Enter / Space) flips it to the About side.
 */
export default function IdCard() {
  const [flipped, setFlipped] = useState(false)
  const [pose, setPose] = useState<Pose>(REST)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ startX: number; startY: number; moved: boolean } | null>(null)
  const nudgeTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(nudgeTimer.current), [])

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { startX: event.clientX, startY: event.clientY, moved: false }
    setDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current) return
    const dx = event.clientX - current.startX
    const dy = event.clientY - current.startY
    if (Math.abs(dx) + Math.abs(dy) > CLICK_SLOP) current.moved = true
    setPose({
      x: clamp(dx, -180, 180),
      y: clamp(dy, -60, 220),
      r: clamp(dx * 0.12, -28, 28),
    })
  }

  function endDrag() {
    const current = drag.current
    drag.current = null
    setDragging(false)
    setPose(REST) // springs back with the CSS transition
    if (current && !current.moved) setFlipped((value) => !value)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setFlipped((value) => !value)
      return
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      const direction = event.key === 'ArrowLeft' ? -1 : 1
      setPose({ x: direction * 60, y: 0, r: direction * 12 })
      window.clearTimeout(nudgeTimer.current)
      nudgeTimer.current = window.setTimeout(() => setPose(REST), 220)
    }
  }

  return (
    <div className="id-stage">
      <span className="id-anchor" aria-hidden="true" />

      <div
        className={`id-rig${dragging ? ' is-dragging' : ''}`}
        style={{ transform: `translate(${pose.x}px, ${pose.y}px) rotate(${pose.r}deg)` }}
      >
        <span className="id-lanyard" aria-hidden="true" />

        <div
          className="id-card"
          role="button"
          tabIndex={0}
          aria-label={`${site.name} ID card. Drag to move, or press Enter to flip.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={handleKeyDown}
        >
          <div className={`id-flip${flipped ? ' is-flipped' : ''}`}>
            <div className="id-face id-front" aria-hidden={flipped}>
              <div className="id-front__top">{about.education[0]}</div>
              <ProjectImage
                className="id-photo"
                src={site.aboutPortrait}
                alt="Portrait of Srinidhi Karanam"
                label="Portrait placeholder: add public/images/about-portrait.png"
              />
              <div className="id-front__name">{site.name}</div>
              <div className="id-front__meta">
                <span>{about.education[1]}</span>
                <span>{about.education[2]}</span>
              </div>
              <div className="id-front__role">Aspiring Software Developer</div>
            </div>

            <div className="id-face id-back" aria-hidden={!flipped}>
              <div className="id-back__top">About me</div>
              <p className="id-back__text">{about.paragraph}</p>
              <p className="id-back__tagline">{about.tagline}</p>
              <ul className="id-back__interests" aria-label="Interests">
                {about.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
