import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Link from '../Link'
import { links } from '../config/links'
import StickerArt from '../stickers/StickerArt'
import { earn, firstBurst, has, stickers, useFound } from '../stickers/store'

const COLOURS = ['#FFC94A', '#FF8FC0', '#49C5EE', '#7BDDA4', '#DDE4FF', '#FFFFFF']

/** About 20 pieces of paper, thrown once into an empty area so they never cover the text. */
function burst(root: HTMLElement) {
  const wrap = root.querySelector('.wrap')!.getBoundingClientRect()
  const words = [...root.querySelectorAll('.cline')].map((l) => {
    const range = document.createRange()
    range.selectNodeContents(l)
    return range.getBoundingClientRect().right
  })
  const box = root.getBoundingClientRect()
  const free = wrap.right - Math.max(...words)
  // Computer: the empty space right of the heading. Phone: the empty band above it.
  const side = free > 240
  const x0 = (side ? wrap.right - free / 2 : wrap.left + wrap.width / 2) - box.left
  const y0 = side ? 190 : 34
  const spread = side ? free / 2 - 16 : wrap.width / 2 - 10
  const rise = side ? 130 : 120
  const fall = side ? 24 : 18
  for (let i = 0; i < 20; i++) {
    const bit = document.createElement('i')
    bit.className = 'paper-bit'
    bit.setAttribute('aria-hidden', 'true')
    root.append(bit)
    const across = gsap.utils.random(-1, 1)
    const high = gsap.utils.random(0.45, 1)
    const up = gsap.utils.random(0.32, 0.45)
    const down = gsap.utils.random(0.55, 0.8)
    gsap.set(bit, { width: gsap.utils.random(6, 11), height: gsap.utils.random(9, 15), backgroundColor: COLOURS[i % COLOURS.length], x: x0, y: y0, scale: 0.4, rotation: gsap.utils.random(0, 180) })
    gsap.timeline({ onComplete: () => bit.remove() })
      .to(bit, { x: x0 + across * spread, duration: up + down, ease: 'power2.out' }, 0)
      .to(bit, { rotation: `+=${gsap.utils.random(-320, 320)}`, duration: up + down, ease: 'none' }, 0)
      .to(bit, { y: y0 - high * rise, scale: 1, duration: up, ease: 'power2.out' }, 0)
      .to(bit, { y: y0 + gsap.utils.random(0, fall), duration: down, ease: 'power1.in' }, up)
      .to(bit, { opacity: 0, duration: 0.25, ease: 'none' }, up + down - 0.25)
  }
}

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const found = useFound()
  const [ended, setEnded] = useState(false)

  useGSAP((_, contextSafe) => {
    const section = root.current!
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seenBefore = has('contact') // for example after a reload
    const fresh = !seenBefore && section.getBoundingClientRect().top >= innerHeight
    const heading = calm || !fresh ? null
      : gsap.from('.cline', { y: 44, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out', paused: true, clearProps: 'transform,opacity' })
    if (seenBefore) { setEnded(true); return }

    const end = contextSafe!(() => {
      earn('contact')
      setEnded(true)
      gsap.from('.result', { opacity: 0, y: calm ? 0 : 14, duration: 0.45, ease: 'power2.out' })
      if (!calm && firstBurst()) burst(section)
    }) as () => void

    // Watches the section itself, so it also works on very tall screens where the page ends early.
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      if (heading) heading.play().then(end)
      else end()
    }, { threshold: 0.4 })
    io.observe(section)
    return () => io.disconnect()
  }, { scope: root })

  return (
    <footer className="contact pattern dark" id="contact" ref={root}>
      <div className="wrap">
        <div className="contact-top">
          <div>
            <h2><span className="cline">Got a role or a project?</span> <span className="cline">Let's talk.</span></h2>
            <p className="lead">I'm looking for full-time product design and UI/UX roles and freelance work.</p>
          </div>
          <Link className="btn btn-accent" href={links.email && `mailto:${links.email}`}>{links.email || '[YOUR EMAIL]'}</Link>
          <p className={ended ? 'result on' : 'result'}>
            {ended && <>
              <span aria-hidden="true">{found.map((id) => <StickerArt key={id} id={id} size={28} />)}</span>
              {found.length === stickers.length ? `You found all ${stickers.length} stickers.` : `You found ${found.length} of ${stickers.length} stickers.`}
            </>}
          </p>
        </div>
        <div className="foot">
          <p className="small">© 2026 Harsh Vardhan Jangid, Jaipur</p>
          <ul>
            <li><Link className="flink" href={links.behance}>Behance</Link></li>
            <li><Link className="flink" href={links.linkedin}>{links.linkedin ? 'LinkedIn' : '[LINKEDIN]'}</Link></li>
            <li><Link className="flink" href={links.resume} download>{links.resume ? 'Resume' : '[RESUME PDF]'}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
