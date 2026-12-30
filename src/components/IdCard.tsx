import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import ProjectImage from './ProjectImage'
import { about } from '../data/about'
import { site } from '../data/site'
import '../styles/idcard.css'

type Vec = { x: number; y: number; r: number }
type Body = Vec & { vx: number; vy: number; vr: number }

const AT_REST: Body = { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }
const NO_TARGET: Vec = { x: 0, y: 0, r: 0 }
/** Movement below this many pixels counts as a click, not a drag. */
const CLICK_SLOP = 6
const MAX_STEP = 1 / 30

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * A lanyard ID card in the hero, moved by a small spring simulation.
 * While dragged, the card follows the pointer with a little lag. On release it
 * swings like a pendulum and settles. A click (or Enter / Space) flips it.
 */
export default function IdCard() {
  const [flipped, setFlipped] = useState(false)
  const rigRef = useRef<HTMLDivElement>(null)
  const body = useRef<Body>({ ...AT_REST })
  const target = useRef<Vec>(NO_TARGET)
  const drag = useRef<{ startX: number; startY: number; moved: boolean } | null>(null)
  const frame = useRef<number | undefined>(undefined)
  const lastTime = useRef(0)
  const nudgeTimer = useRef<number | undefined>(undefined)

  function paint() {
    const { x, y, r } = body.current
    if (rigRef.current) rigRef.current.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`
  }

  function step(now: number) {
    const dt = Math.min((now - lastTime.current) / 1000, MAX_STEP)
    lastTime.current = now
    const b = body.current
    const t = target.current
    const dragging = drag.current !== null

    // Position: a soft spring towards the target (the pointer, or rest)
    const kPos = dragging ? 150 : 80
    const cPos = 2 * Math.sqrt(kPos) * (dragging ? 0.75 : 0.5)
    b.vx += (kPos * (t.x - b.x) - cPos * b.vx) * dt
    b.vy += (kPos * (t.y - b.y) - cPos * b.vy) * dt
    b.x += b.vx * dt
    b.y += b.vy * dt

    // Rotation: a lightly damped pendulum, so it swings a few times before settling
    const kRot = dragging ? 110 : 40
    const cRot = 2 * Math.sqrt(kRot) * (dragging ? 0.8 : 0.16)
    b.vr += (kRot * (t.r - b.r) - cRot * b.vr) * dt
    b.r += b.vr * dt

    paint()

    const still =
      Math.abs(b.x) + Math.abs(b.y) + Math.abs(b.r) < 0.02 &&
      Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.vr) < 0.02
    if (!dragging && still) {
      body.current = { ...AT_REST }
      paint()
      frame.current = undefined
      return
    }
    frame.current = requestAnimationFrame(step)
  }

  function wake() {
    if (frame.current !== undefined) return
    lastTime.current = performance.now()
    frame.current = requestAnimationFrame(step)
  }

  useEffect(
    () => () => {
      if (frame.current !== undefined) cancelAnimationFrame(frame.current)
      window.clearTimeout(nudgeTimer.current)
    },
    [],
  )

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { startX: event.clientX, startY: event.clientY, moved: false }
    wake()
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current) return
    const dx = event.clientX - current.startX
    const dy = event.clientY - current.startY
    if (Math.abs(dx) + Math.abs(dy) > CLICK_SLOP) current.moved = true
    target.current = {
      x: clamp(dx, -180, 180),
      y: clamp(dy, -60, 220),
      r: clamp(dx * 0.1, -25, 25),
    }
    wake()
  }

  function endDrag() {
    const current = drag.current
    drag.current = null
    target.current = NO_TARGET
    if (current && !current.moved) setFlipped((value) => !value)
    wake()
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
      target.current = { x: direction * 60, y: 0, r: direction * 12 }
      wake()
      window.clearTimeout(nudgeTimer.current)
      nudgeTimer.current = window.setTimeout(() => {
        target.current = NO_TARGET
        wake()
      }, 200)
    }
  }

  return (
    <div className="id-stage">
      <span className="id-anchor" aria-hidden="true" />

      <div ref={rigRef} className="id-rig">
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
          onDragStart={(event) => event.preventDefault()}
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
