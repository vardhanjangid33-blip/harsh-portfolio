import { useCallback, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { deskItems } from '../config/desk'
import { setDeskLanded } from '../stickers/store'

/** The order things land in on a computer */
const GROUPS = [
  ['macbook', 'keyboard', 'mouse'],
  ['ipad', 'phone', 'glasses'],
  ['controller', 'sticky-note', 'sketchbook', 'pencil'],
  ['weekly-plan', 'book'],
  ['photo-print', 'code-tag', 'jaipur-ticket'],
]
const STARTS = [0.02, 0.17, 0.33, 0.5, 0.65] // how far through the hold each group begins (all land by 0.8)
const HOLD_MS = 200 // touch: how long to press before an item is picked up
const STEP = 16 // keyboard: pixels per arrow press
const KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

type Item = {
  id: string
  el: HTMLElement
  art: HTMLElement
  angle: () => number
  /** Distance from the starting place, as a share of the board width, so it survives resizing */
  fx: number
  fy: number
  landed: boolean
  drop?: gsap.core.Timeline
}

export function useDesk(hold: RefObject<HTMLDivElement | null>) {
  const api = useRef<{ tidy: () => void }>({ tidy: () => {} })
  const tidy = useCallback(() => api.current.tidy(), [])

  useGSAP((_, contextSafe) => {
    const root = hold.current!
    const board = root.querySelector<HTMLElement>('.board')!
    const hint = root.querySelector<HTMLElement>('.hint')!
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wideBoard = window.matchMedia('(min-width: 700px)')
    const stop = new AbortController()
    const listen = (el: EventTarget, type: string, fn: (e: never) => void, options: AddEventListenerOptions = {}) =>
      el.addEventListener(type, contextSafe!(fn) as EventListener, { ...options, signal: stop.signal })

    const items: Item[] = [...board.querySelectorAll<HTMLElement>('.item')].map((el) => {
      const data = deskItems.find((d) => d.id === el.dataset.id)!
      return {
        id: data.id, el, art: el.querySelector<HTMLElement>('.art')!,
        angle: () => (wideBoard.matches ? data.desktop : data.mobile)[4], fx: 0, fy: 0, landed: true,
      }
    })
    const byId = (id: string) => items.find((i) => i.id === id)!
    const itemOf = (target: EventTarget | null) => {
      const el = target instanceof Element && target.closest('.item')
      return el ? items.find((i) => i.el === el) : undefined
    }

    // ── Position ──
    /** Keeps the whole rotated item inside the board. */
    const inside = (item: Item, x: number, y: number) => {
      const { offsetWidth: w, offsetHeight: h, offsetLeft: l, offsetTop: t } = item.el
      const a = (item.angle() * Math.PI) / 180
      const halfW = (Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) / 2
      const halfH = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2
      const cx = l + w / 2
      const cy = t + h / 2
      return [
        gsap.utils.clamp(Math.min(0, halfW - cx), Math.max(0, board.clientWidth - halfW - cx), x),
        gsap.utils.clamp(Math.min(0, halfH - cy), Math.max(0, board.clientHeight - halfH - cy), y),
      ]
    }
    const place = (item: Item, x: number, y: number, duration = 0) => {
      const [px, py] = inside(item, x, y)
      item.fx = px / board.clientWidth
      item.fy = py / board.clientWidth
      if (duration && !calm.matches) gsap.to(item.el, { x: px, y: py, duration, ease: 'power2.out', overwrite: 'auto' })
      else { gsap.killTweensOf(item.el, 'x,y'); gsap.set(item.el, { x: px, y: py }) }
    }
    let top = 1
    const toFront = (item: Item) => { item.el.style.zIndex = String(++top) }

    // ── Drops ──
    const land = (item: Item) => {
      item.landed = true
      item.drop?.kill()
      item.drop = undefined
      gsap.set(item.art, { clearProps: 'transform,opacity' })
      if (items.every((i) => i.landed)) setDeskLanded()
    }
    const lift = (item: Item) => { item.landed = false; gsap.set(item.art, { opacity: 0 }) }
    const drop = (item: Item, delay: number) => {
      if (item.landed || item.drop) return
      const angle = item.angle()
      const size = item.el.offsetHeight
      item.drop = gsap.timeline({ delay, onComplete: () => land(item) })
        .set(item.art, { y: -Math.min(320, size + 140), scale: 1.16, rotation: angle + (angle < 0 ? -7 : 7) })
        .to(item.art, { opacity: 1, duration: 0.1, ease: 'none' })
        .to(item.art, { y: 0, scale: 1, rotation: angle, duration: 0.32, ease: 'power2.in' }, 0)
        .to(item.art, { scaleX: 1.05, scaleY: 0.93, duration: 0.07, ease: 'power1.out' })
        .to(item.art, { scaleX: 1, scaleY: 1, duration: 0.13, ease: 'power2.out' })
    }
    const landAll = () => items.forEach((i) => { if (!i.landed) land(i) })

    let played = false // drops happen once per visit
    let flowFree = 0
    const mm = gsap.matchMedia()
    const desktop = '(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 640px)'
    mm.add({ desktop, flow: '(prefers-reduced-motion: no-preference) and (max-width: 1023.98px), (prefers-reduced-motion: no-preference) and (max-height: 639.98px)' }, (ctx) => {
      // Already on screen or passed (for example after a reload): leave everything in place.
      if (board.getBoundingClientRect().top < innerHeight || played) return
      items.forEach(lift)

      if (ctx.conditions!.desktop && document.documentElement.classList.contains('motion')) {
        const section = root.querySelector<HTMLElement>('.desk')!
        let next = 0
        let free = 0 // keeps groups in order when someone scrolls quickly
        ScrollTrigger.create({
          trigger: root,
          start: () => `top ${parseFloat(getComputedStyle(section).top)}px`,
          end: () => `+=${innerHeight * 1.5}`,
          onUpdate: ({ progress }) => {
            while (next < GROUPS.length && progress >= STARTS[next]) {
              const now = gsap.ticker.time
              const begin = Math.max(now, free)
              GROUPS[next].forEach((id, i) => drop(byId(id), begin - now + i * 0.08))
              free = begin + 0.2
              next++
              played = true
            }
          },
          onLeave: () => { played = true; landAll() },
          // On shorter screens the heading would be cut by the top edge while the desk is held, so it steps aside.
          onToggle: ({ isActive }) => {
            const hide = isActive && innerHeight < 934
            gsap.to(section.querySelector('h2'), { opacity: hide ? 0 : 1, duration: 0.2, ease: 'none', overwrite: true })
          },
        })
      } else {
        ScrollTrigger.create({ trigger: board, start: 'bottom 55%', once: true, onEnter: () => { played = true; landAll() } })
        items.forEach((item) => ScrollTrigger.create({
          trigger: item.el, start: 'top 82%', once: true,
          onEnter: () => {
            played = true
            const now = gsap.ticker.time
            const begin = Math.max(now, flowFree)
            flowFree = begin + 0.08
            drop(item, begin - now)
          },
        }))
      }
      return () => { landAll(); gsap.set(root.querySelector('h2'), { clearProps: 'opacity' }) }
    })

    if (items.every((i) => i.landed)) setDeskLanded()

    // ── Picking up and moving ──
    let held: { item: Item; gx: number; gy: number; lastX: number; lean: gsap.QuickToFunc | null } | null = null
    let quiet = 0 // time until which a click counts as the end of a drag, not as a click

    const pick = (item: Item, x: number, y: number) => {
      cancelSurprise(item)
      const r = board.getBoundingClientRect()
      const W = board.clientWidth
      held = { item, gx: x - r.left - item.fx * W, gy: y - r.top - item.fy * W, lastX: x, lean: null }
      toFront(item)
      item.el.classList.add('held')
      if (!calm.matches) {
        gsap.to(item.art, { scale: 1.07, duration: 0.15, ease: 'power2.out', overwrite: 'auto' })
        held.lean = gsap.quickTo(item.art, 'rotation', { duration: 0.25, ease: 'power2.out' })
      }
      if (getComputedStyle(hint).opacity !== '0') gsap.to(hint, { autoAlpha: 0, duration: 0.3, delay: 0.4 })
    }
    const drag = (x: number, y: number) => {
      if (!held) return
      const r = board.getBoundingClientRect()
      place(held.item, x - r.left - held.gx, y - r.top - held.gy)
      held.lean?.(held.item.angle() + gsap.utils.clamp(-9, 9, (x - held.lastX) * 1.4))
      held.lastX = x
      settle.restart(true)
    }
    // Leans back to its own angle when the hand stops moving
    const settle = gsap.delayedCall(0.08, () => held?.lean?.(held.item.angle())).pause()
    const release = () => {
      if (!held) return
      const { item } = held
      held = null
      settle.pause()
      quiet = performance.now() + 350
      item.el.classList.remove('held')
      gsap.killTweensOf(item.art)
      if (calm.matches) gsap.set(item.art, { clearProps: 'transform' })
      else gsap.to(item.art, { scale: 1, rotation: item.angle(), duration: 0.35, ease: 'back.out(2.2)', clearProps: 'transform' })
    }

    // Mouse and pen: drag straight away
    let press: { item: Item; x: number; y: number } | null = null
    listen(board, 'pointerdown', (e: PointerEvent) => {
      const item = itemOf(e.target)
      quiet = 0
      if (e.pointerType === 'touch' || e.button !== 0 || !item?.landed) return
      press = { item, x: e.clientX, y: e.clientY }
      item.el.setPointerCapture(e.pointerId)
    })
    listen(board, 'pointermove', (e: PointerEvent) => {
      if (!press || e.pointerType === 'touch') return
      if (!(e.buttons & 1)) return endPress()
      if (!held && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 4) pick(press.item, press.x, press.y)
      drag(e.clientX, e.clientY)
    })
    const endPress = () => { if (press) { press = null; release() } }
    listen(board, 'pointerup', endPress)
    listen(board, 'pointercancel', endPress)
    listen(board, 'lostpointercapture', endPress)
    listen(board, 'dragstart', (e: DragEvent) => e.preventDefault())

    // Touch: a normal swipe always scrolls the page. Press for a moment to pick something up.
    let finger: { id: number; x: number; y: number; item: Item; timer: number } | null = null
    const find = (e: TouchEvent) => [...e.changedTouches].find((t) => t.identifier === finger?.id)
    const endTouch = (e: TouchEvent) => {
      if (!finger || !find(e)) return
      clearTimeout(finger.timer)
      finger = null
      if (held) { if (e.cancelable) e.preventDefault(); release() }
    }
    listen(board, 'touchstart', (e: TouchEvent) => {
      const item = itemOf(e.target)
      if (e.touches.length > 1) { // a second finger means pinch or scroll, so let go
        if (finger) clearTimeout(finger.timer)
        finger = null
        return release()
      }
      if (!item?.landed) return
      const t = e.changedTouches[0]
      finger = {
        id: t.identifier, x: t.clientX, y: t.clientY, item,
        timer: window.setTimeout(contextSafe!(() => { if (finger) pick(item, finger.x, finger.y) }) as () => void, HOLD_MS),
      }
    }, { passive: true })
    listen(board, 'touchmove', (e: TouchEvent) => {
      const t = find(e)
      if (!finger || !t) return
      if (held) { if (e.cancelable) e.preventDefault(); drag(t.clientX, t.clientY) }
      else if (Math.hypot(t.clientX - finger.x, t.clientY - finger.y) > 8) { clearTimeout(finger.timer); finger = null }
      else { finger.x = t.clientX; finger.y = t.clientY }
    }, { passive: false })
    listen(board, 'touchend', endTouch, { passive: false })
    listen(board, 'touchcancel', endTouch)
    listen(board, 'contextmenu', (e: Event) => { if (finger || held) e.preventDefault() })

    // Keyboard
    listen(board, 'focusin', (e: FocusEvent) => { if (itemOf(e.target)) { played = true; if ((e.target as Element).matches(':focus-visible')) landAll() } })
    listen(board, 'keydown', (e: KeyboardEvent) => {
      const item = itemOf(e.target)
      const dir = KEYS[e.key]
      if (!item || !dir || e.altKey || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      toFront(item)
      const W = board.clientWidth
      place(item, item.fx * W + dir[0] * STEP, item.fy * W + dir[1] * STEP, 0.15)
    })

    // ── Small surprises on click or tap ──
    const surprises = new Map<Item, gsap.core.Timeline>()
    const cancelSurprise = (item: Item) => { surprises.get(item)?.progress(1).kill(); surprises.delete(item) }
    const surprise = (item: Item) => {
      if (calm.matches || surprises.get(item)?.isActive()) return
      const tl = gsap.timeline()
      const part = (s: string) => item.el.querySelector(s)
      const w = item.el.offsetWidth
      const angle = item.angle()
      if (item.id === 'phone') {
        tl.to(part('.jumper'), { y: -38, duration: 0.26, ease: 'power2.out' })
          .to(part('.jumper'), { y: 0, duration: 0.24, ease: 'power2.in' })
          .to(part('.jumper'), { scaleY: 0.82, transformOrigin: '50% 100%', duration: 0.06 })
          .to(part('.jumper'), { scaleY: 1, duration: 0.14, ease: 'power2.out' })
      } else if (item.id === 'macbook') {
        tl.to(part('.glow'), { opacity: 0.6, duration: 0.35, ease: 'sine.out' })
          .to(part('.glow'), { opacity: 0, duration: 0.75, ease: 'sine.inOut' })
      } else if (item.id === 'sticky-note') {
        tl.to(item.el, { '--peel': 1, duration: 0.35, ease: 'power2.out' })
          .to(item.el, { '--peel': 0, duration: 0.4, ease: 'bounce.out' }, '+=0.12')
      } else if (item.id === 'pencil') {
        tl.set(part('.stroke'), { opacity: 1, scaleX: 0 })
          .to(part('.stroke'), { scaleX: 1, duration: 0.45, ease: 'power1.inOut' }, 0)
          .to(item.art, { x: -w * 0.34, duration: 0.45, ease: 'power1.inOut' }, 0)
          .to(item.art, { x: 0, duration: 0.35, ease: 'power2.inOut' }, 0.6)
          .to(part('.stroke'), { opacity: 0, duration: 0.6, ease: 'none' }, 0.95)
          .set(item.art, { clearProps: 'transform' })
      } else {
        tl.to(item.art, { keyframes: { rotation: [angle, angle - 5, angle + 4, angle - 2, angle] }, duration: 0.5, ease: 'none' })
          .set(item.art, { clearProps: 'transform' })
      }
      surprises.set(item, tl)
    }
    listen(board, 'click', (e: MouseEvent) => {
      const item = itemOf(e.target)
      if (item?.landed && performance.now() > quiet) surprise(item)
    })

    // ── Tidy, resizing ──
    api.current.tidy = contextSafe!(() => {
      release()
      landAll()
      items.forEach((item) => {
        cancelSurprise(item)
        item.fx = item.fy = 0
        gsap.to(item.el, {
          x: 0, y: 0, duration: calm.matches ? 0 : 0.6, ease: 'power3.inOut', overwrite: 'auto',
          onComplete: () => { item.el.style.zIndex = '' },
        })
      })
      top = 1
    }) as () => void

    let layout = wideBoard.matches
    const resize = new ResizeObserver(contextSafe!(() => {
      const changed = layout !== wideBoard.matches
      layout = wideBoard.matches
      const W = board.clientWidth
      items.forEach((i) => {
        if (changed) i.fx = i.fy = 0
        if (i.fx || i.fy || changed) place(i, i.fx * W, i.fy * W)
      })
    }) as () => void)
    resize.observe(board)

    return () => { stop.abort(); resize.disconnect(); if (finger) clearTimeout(finger.timer) }
  }, { scope: hold })

  return { tidy }
}
