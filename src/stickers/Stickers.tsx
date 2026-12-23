import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import StickerArt from './StickerArt'
import { deskHasLanded, earn, has, onDeskLanded, stickers, useFound, type StickerId } from './store'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Stickers() {
  const found = useFound()
  const [inPill, setInPill] = useState<StickerId[]>([]) // what the pill already counts (a flying sticker is not in it yet)
  const [flying, setFlying] = useState<StickerId | null>(null)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLElement>(null)
  const pill = useRef<HTMLButtonElement>(null)
  const flyer = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const openNow = useRef(false)
  openNow.current = open

  // ── Earning: a sticker is won when its section is really on screen, not when a link jumps past it ──
  useEffect(() => {
    let deskSeen = false
    const watch = (id: StickerId, options: IntersectionObserverInit, seen: (inView: boolean) => void) => {
      const el = document.getElementById(id)
      if (!el || has(id)) return null
      const io = new IntersectionObserver((entries) => seen(entries.at(-1)!.isIntersecting), options)
      io.observe(el)
      return io
    }
    const middle = { rootMargin: '-40% 0px -40% 0px' }
    const watching = (['work', 'more', 'play', 'about'] as const).map((id) => {
      const io = watch(id, middle, (inView) => { if (inView) { earn(id); io?.disconnect() } })
      return io
    })
    const desk = () => { if (deskSeen && deskHasLanded()) earn('desk') }
    watching.push(watch('desk', middle, (inView) => { deskSeen = inView; desk() }))
    const off = onDeskLanded(desk)
    // Contact is earned by its own ending, see Contact.tsx
    return () => { watching.forEach((io) => io?.disconnect()); off() }
  }, [])

  // ── New stickers fly into the pill one at a time ──
  useEffect(() => {
    if (!started.current) { // progress from earlier in this visit
      started.current = true
      if (found.length) { setInPill(found); return }
    }
    if (flying) return
    const next = found.find((id) => !inPill.includes(id))
    if (!next) return
    if (calm()) setInPill(found)
    else setFlying(next)
  }, [found, inPill, flying])

  const { contextSafe } = useGSAP(() => {
    if (!flying) return
    const el = flyer.current!
    const target = pill.current!
    const heading = document.querySelector(`#${flying} h2`)!.getBoundingClientRect()
    const size = 64
    const startX = gsap.utils.clamp(16, innerWidth - size - 16, heading.right + 20)
    const startY = gsap.utils.clamp(24, innerHeight - 200, heading.top + heading.height / 2 - size / 2)
    // The pill's resting place, even while it is moved out of the way
    const endX = target.offsetLeft + box.current!.offsetLeft + 8
    const endY = innerHeight - parseFloat(getComputedStyle(box.current!).bottom) - target.offsetHeight / 2 - size / 2
    gsap.timeline({ delay: flying === 'contact' ? 1.1 : 0.15, onComplete: () => { setInPill((list) => [...list, flying]); setFlying(null); bounce() } })
      .fromTo(el, { x: startX, y: startY, scale: 0, rotation: -24, opacity: 1 }, { scale: 1, rotation: 6, duration: 0.3, ease: 'back.out(2)' })
      .to(el, { x: endX, duration: 0.55, ease: 'power1.in' }, 0.42)
      .to(el, { y: endY, duration: 0.55, ease: 'power2.in' }, 0.42)
      .to(el, { scale: 0.35, rotation: 30, duration: 0.55, ease: 'power1.in' }, 0.42)
  }, { dependencies: [flying] })

  const bounce = contextSafe(() => {
    gsap.fromTo(pill.current, { scale: 1.18 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', clearProps: 'scale' })
  })

  // ── The pill steps aside whenever it would cover a button or link ──
  const away = useRef(false)
  const shown = inPill.length > 0 || flying !== null
  useEffect(() => {
    if (!shown) return
    const hide = (yes: boolean) => {
      if (away.current === yes) return
      away.current = yes
      box.current!.classList.toggle('away', yes)
      gsap.to(box.current, { y: yes ? 90 : 0, duration: calm() ? 0 : 0.22, ease: 'power2.out', overwrite: 'auto' })
    }
    let frame = 0
    const check = () => {
      frame = 0
      const b = box.current!
      if (openNow.current || b.contains(document.activeElement)) return hide(false)
      const right = b.offsetLeft + b.offsetWidth + 8
      const left = b.offsetLeft - 8
      const bottom = innerHeight
      const early = 100 // start moving before a button arrives, so they never touch while scrolling
      const top = bottom - b.offsetHeight - parseFloat(getComputedStyle(b).bottom) - 10
      hide([...document.querySelectorAll('.btn, .flink')].some((el) => {
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.right > left && r.left < right && r.bottom > top - early && r.top < bottom + early * 2.5
      }))
    }
    const soon = () => { frame ||= requestAnimationFrame(check) }
    check()
    addEventListener('scroll', soon, { passive: true })
    addEventListener('resize', soon)
    box.current!.addEventListener('focusin', soon)
    const node = box.current!
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', soon)
      removeEventListener('resize', soon)
      node.removeEventListener('focusin', soon)
    }
  }, [shown, open])

  // ── Closing the sheet: Escape or a click outside ──
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); pill.current?.focus() } }
    const click = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    addEventListener('keydown', key)
    addEventListener('pointerdown', click)
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', click) }
  }, [open])

  useGSAP(() => {
    if (open && !calm()) gsap.from('.sheet', { scale: 0.9, y: 12, opacity: 0, duration: 0.25, ease: 'back.out(1.6)', transformOrigin: '100% 100%' })
  }, { dependencies: [open], scope: box })

  if (!shown) return null
  return (
    <>
      <aside className="stickers" aria-label="Stickers" ref={box}>
        <button type="button" className="pill" ref={pill} aria-expanded={open} aria-controls="sticker-sheet"
          aria-label={`${inPill.length}/${stickers.length} stickers found`} onClick={() => setOpen(!open)}>
          <StickerArt id={inPill.at(-1) ?? 'work'} size={26} empty={!inPill.length} />
          {inPill.length}/{stickers.length}
        </button>
        {open && (
          <ul className="sheet" id="sticker-sheet" aria-label="Sticker sheet">
            {stickers.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>
                  <StickerArt id={id} size={56} empty={!inPill.includes(id)} />
                  {name}<span className="sr">{inPill.includes(id) ? ', found' : ', not found yet'}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </aside>
      {flying && <span className="flyer" ref={flyer} aria-hidden="true"><StickerArt id={flying} size={64} /></span>}
    </>
  )
}
