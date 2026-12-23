import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { Project } from '../config/explorations'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? 'M18 11H4M10 5l-6 6 6 6' : 'M4 11h14M12 5l6 6-6 6'} />
    </svg>
  )
}

/** Full-screen slides. Swiping is the browser's own sideways scrolling, so it feels natural on phones. */
export default function Slider({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const target = useRef<number | null>(null) // the slide being moved to, so quick clicks add up
  const [index, setIndex] = useState(0)
  const { slides } = project
  const many = slides.length > 1

  useEffect(() => {
    const el = dialog.current!
    if (!el.open) el.showModal()
    el.focus()
    const tween = gsap.from(el, { opacity: 0, duration: 0.2, ease: 'none', clearProps: 'opacity' })
    const grow = calm() ? null : gsap.from(track.current, { scale: 0.94, duration: 0.3, ease: 'power2.out', clearProps: 'transform' })
    return () => { tween.revert(); grow?.revert() }
  }, [])

  const go = (step: number) => {
    const next = gsap.utils.clamp(0, slides.length - 1, (target.current ?? index) + step)
    target.current = next
    const el = track.current!
    el.scrollTo({ left: next * el.clientWidth, behavior: calm() ? 'instant' : 'smooth' })
  }
  const onScroll = () => {
    const el = track.current!
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
    if (target.current !== null && Math.abs(el.scrollLeft - target.current * el.clientWidth) < 2) target.current = null
  }
  const byHand = () => { target.current = null }

  return (
    <dialog ref={dialog} className="slider dark" tabIndex={-1} aria-label={project.name} onClose={onClose}
      onClick={(e) => { if (!(e.target as Element).closest('img, button')) dialog.current?.close() }}
      onKeyDown={(e) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
        if (step && many) { e.preventDefault(); go(step) }
      }}>
      <button type="button" className="btn btn-soft slider-close" onClick={() => dialog.current?.close()}>Close</button>
      <ul className="track" ref={track} tabIndex={-1} onScroll={onScroll} onTouchStart={byHand} onWheel={byHand}>
        {slides.map((s, i) => (
          <li key={s.lg} aria-hidden={i !== index}>
            <img src={s.lg} srcSet={s.sm === s.lg ? undefined : `${s.sm} 720w, ${s.lg} ${s.width}w`}
              sizes="min(100vw - 32px, 80vh)" width={s.width} height={s.width * 1.25} alt={s.alt} draggable={false} />
          </li>
        ))}
      </ul>
      {many && <>
        <button type="button" className="btn btn-soft round prev" aria-label="Previous slide" aria-disabled={index === 0} onClick={() => go(-1)}><Arrow back /></button>
        <p className="count" aria-live="polite"><span className="sr">Slide </span>{index + 1}/{slides.length}</p>
        <button type="button" className="btn btn-soft round next" aria-label="Next slide" aria-disabled={index === slides.length - 1} onClick={() => go(1)}><Arrow /></button>
      </>}
    </dialog>
  )
}
