import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const HOT = '.btn, .tlink, .flink, .logo, .card, .graphic, .folder, .game'
const PRESS = '.btn, .card, .graphic'
const LINE = '.tlink, .flink, .logo'
const TILT = 3 // degrees, for the cards in More work
const calmNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const quick = { duration: 0.2, ease: 'power2.out', overwrite: 'auto' } as const

const move = (target: gsap.TweenTarget, vars: gsap.TweenVars) => {
  if (!calmNow()) gsap.to(target, { ...quick, ...vars })
}
// Going back to rest also removes the leftover transform, so text stays crisp.
const rest = (target: gsap.TweenTarget, vars: gsap.TweenVars) => move(target, { ...vars, clearProps: 'transform' })

/** Paper slides up and straightens, clip tilts, front panel tips forward. Also used once on phones while scrolling. */
export function poseFolder(el: Element, hot: boolean, duration = 0.25) {
  const paper = el.querySelector('.paper')!
  const clip = el.querySelector('.clip')
  const front = el.querySelector('.folder-front')
  if (hot) {
    move(paper, { y: -14, rotation: 0, duration })
    move(clip, { rotation: 10, transformOrigin: '50% 20%', duration })
    move(front, { rotationX: -3.5, transformPerspective: 1100, transformOrigin: '50% 100%', duration })
  } else {
    rest(paper, { y: 0, rotation: getComputedStyle(paper).getPropertyValue('--tilt'), duration })
    rest(clip, { rotation: 0, duration })
    rest(front, { rotationX: 0, duration })
  }
}

/** All hover, focus and press effects. Hover and keyboard focus always get the same response. */
export function useInteractions() {
  useGSAP((_, contextSafe) => {
    const stop = new AbortController()
    const on = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) =>
      document.addEventListener(type, contextSafe!(fn) as EventListener, { signal: stop.signal, passive: true })

    let hovered: Element | null = null
    let focused: Element | null = null
    let pressed: Element | null = null
    let active = new Set<Element>()

    const line = (el: Element, show: boolean) => {
      const always = el.matches('.flink') // footer links are underlined in the design, so theirs is redrawn
      if (calmNow()) return void gsap.set(el, { '--u': show || always ? 1 : 0 })
      if (show) gsap.fromTo(el, { '--u': 0, '--o': '0%' }, { ...quick, '--u': 1, duration: 0.25 })
      else if (!always) gsap.to(el, { ...quick, '--u': 0, '--o': '100%' })
    }

    const button = (el: Element) => {
      const down = el === pressed
      const up = active.has(el)
      if (down) move(el, { y: 2, scale: 0.97, duration: 0.08 })
      else if (up) move(el, { y: -2, scale: 1 })
      else rest(el, { y: 0, scale: 1 })
    }

    // Only the picture leans, so the text under it stays easy to read.
    const tilting = (el: Element) => el.querySelector('.card-img') ?? el

    const card = (el: Element, hot: boolean) => {
      const img = el.querySelector('img')
      const title = el.querySelector('strong')
      if (hot) move(img, { scale: 1.04, duration: 0.25 })
      else {
        rest(img, { scale: 1, duration: 0.25 })
        rest(tilting(el), { rotationX: 0, rotationY: 0, scale: 1 })
      }
      if (title) line(title, hot)
    }

    const playIcon = () => {
      const icon = document.querySelector('.play-icon')
      const hot = [...active].some((el) => el.matches('.game, .btn-play'))
      if (hot) move(icon, { x: 4 })
      else rest(icon, { x: 0 })
    }

    const update = (el: Element, hot: boolean) => {
      if (el.matches('.btn')) button(el)
      if (el.matches(LINE)) line(el, hot)
      if (el.matches('.card, .graphic')) card(el, hot)
      if (el.matches('.folder')) poseFolder(el, hot)
      if (el.matches('.btn-nav')) {
        const arrow = el.querySelector('.arrow')
        if (hot) move(arrow, { x: 2, y: -2 })
        else rest(arrow, { x: 0, y: 0 })
      }
      if (el.matches('.game')) {
        const frame = el.querySelector('.game-frame')
        if (hot) move(frame, { rotation: -1.5, duration: 0.25 })
        else rest(frame, { rotation: 0, duration: 0.25 })
      }
      if (el.matches('.game, .btn-play')) playIcon()
    }

    // Works out which parts are hovered or focused now, and updates only the ones that changed.
    const sync = () => {
      const next = new Set<Element>()
      for (const start of [hovered, focused])
        for (let el = start?.closest(HOT); el; el = el.parentElement?.closest(HOT)) next.add(el)
      const before = active
      active = next
      for (const el of before) if (!next.has(el)) update(el, false)
      for (const el of next) if (!before.has(el)) update(el, true)
    }

    const press = (el: Element | null) => {
      if (el === pressed) return
      const last = pressed
      pressed = el
      for (const item of [last, el]) {
        if (!item) continue
        if (item.matches('.btn')) button(item)
        else if (item === el) move(item, { scale: 0.98, duration: 0.08 })
        else move(item, active.has(item) ? { scale: 1 } : { scale: 1, clearProps: 'transform' })
      }
    }

    const real = (target: EventTarget | null) =>
      target instanceof Element && !target.closest('[data-placeholder]') ? target : null

    on('pointerover', (e) => { if (e.pointerType !== 'touch') { hovered = real(e.target); sync() } })
    on('pointerout', (e) => { if (e.pointerType !== 'touch' && !e.relatedTarget) { hovered = null; press(null); sync() } })
    on('focusin', (e) => { const el = real(e.target); focused = el?.matches(':focus-visible') ? el : null; sync() })
    on('focusout', (e) => { focused = null; if (e.target === pressed) press(null); sync() })
    on('pointerdown', (e) => { if (e.button === 0) press(real(e.target)?.closest(PRESS) ?? null) })
    on('pointerup', () => press(null))
    on('pointercancel', () => press(null))
    on('keydown', (e) => {
      const el = real(e.target)?.closest(PRESS)
      if (el && (e.key === 'Enter' || (e.key === ' ' && el.matches('button')))) press(el)
    })
    on('keyup', () => press(null))

    // Cards in More work lean towards the mouse.
    on('pointermove', (e) => {
      if (e.pointerType === 'touch') return
      const el = real(e.target)?.closest<HTMLElement>('.card, .graphic')
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = gsap.utils.clamp(-1, 1, ((e.clientX - r.left) / r.width) * 2 - 1)
      const y = gsap.utils.clamp(-1, 1, ((e.clientY - r.top) / r.height) * 2 - 1)
      move(tilting(el), { rotationY: x * TILT, rotationX: -y * TILT, transformPerspective: 800 })
    })

    return () => stop.abort()
  })
}
