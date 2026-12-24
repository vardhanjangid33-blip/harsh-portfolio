import './effects.css'

// Custom cursor with faint blue smoke, and a grid that gets clearer around the mouse.
// Plain DOM and one canvas, outside React, so moving the mouse never re-renders the page.

// A small computer mouse, tilted so its nose points up and to the left. The nose is the exact click point.
const BODY = 'M0 0 4.4 1.8Q8.2 3.6 8.6 10L9.4 23C9.6 31 5.6 35 0 35S-9.6 31-9.4 23L-8.6 10Q-8.2 3.6-4.4 1.8Z'
const WINGS = 'M8.8 14 12 17V24.5L9.4 27.5ZM-8.8 14-12 17V24.5L-9.4 27.5Z'
const CURSOR = `<svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
  <g transform="translate(4 4) rotate(-45)" stroke-linejoin="round" stroke-linecap="round">
    <path d="${BODY}${WINGS}" fill="#fff" stroke="#fff" stroke-width="4.4"/>
    <path d="${WINGS}" fill="#2F4BDE" stroke="#14182B" stroke-width="1.4"/>
    <path d="${BODY}" fill="#EEF1FF"/>
    <path class="left" d="M0 0-4.4 1.8Q-8.2 3.6-8.6 10L-8.9 15.6 0 12.6Z" fill="#2F4BDE"/>
    <path d="M0 0 4.4 1.8Q8.2 3.6 8.6 10L8.9 15.6 0 12.6Z" fill="#2F4BDE"/>
    <path d="M-8.9 15.6 0 12.6 8.9 15.6M0 1V12" fill="none" stroke="#14182B" stroke-width="1.4"/>
    <path d="${BODY}" fill="none" stroke="#14182B" stroke-width="1.6"/>
    <path d="M0 6.4V12" stroke="#14182B" stroke-width="4"/>
    <path class="wheel-in" d="M0 6.6V11.6" stroke="#fff" stroke-width="1.7"/>
    <path d="M0 19.4 3.4 24.4 0 29.4-3.4 24.4Z" fill="#2F4BDE" stroke="#14182B" stroke-width="1.2"/>
  </g>
</svg>`
const CLICKABLE = 'a[href], button, .item, [role="button"]'

const LIFE = 1000 // how long one puff takes to fade, ms
const STEP = 13 // a new puff after this many px of movement
const MAX = 70 // never more puffs than this
const SCALE = 0.5 // smoke is soft anyway, so the canvas has half the pixels

type Puff = { x: number; y: number; dx: number; dy: number; size: number; born: number }

/** The lighter grid is plain CSS and works on every device. This adds the parts that need a mouse. */
export function startEffects() {
  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  let stopMouse: (() => void) | null = null
  const choose = () => {
    if (mouse.matches) stopMouse ??= startMouse()
    else { stopMouse?.(); stopMouse = null }
  }
  choose()
  mouse.addEventListener('change', choose)
}

function startMouse() {
  const html = document.documentElement
  const stop = new AbortController()
  const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void) =>
    addEventListener(type, fn, { signal: stop.signal, passive: true, capture: true })

  const layer = document.createElement('div')
  layer.className = 'fx-layer'
  layer.setAttribute('aria-hidden', 'true')
  layer.innerHTML = `<canvas class="fx-smoke"></canvas><div class="fx-cursor">${CURSOR}</div>`
  document.body.append(layer)
  const canvas = layer.querySelector('canvas')!
  const cursor = layer.querySelector<HTMLElement>('.fx-cursor')!
  const ctx = canvas.getContext('2d')
  const sprite = puffImage()

  let x = 0, y = 0 // the mouse
  let gx = 0, gy = 0, strength = 0 // the circle on the grid follows a little behind
  let lastX = 0, lastY = 0 // where the last puff was made
  let inside = false
  let moved = false
  let frame = 0
  let before = 0
  let puffs: Puff[] = []
  let sections: HTMLElement[] = []
  const lit = new Set<HTMLElement>()

  const wake = () => { if (!frame) { before = performance.now(); frame = requestAnimationFrame(draw) } }

  const resize = () => {
    canvas.width = Math.ceil(innerWidth * SCALE)
    canvas.height = Math.ceil(innerHeight * SCALE)
  }

  // An open full-screen popup covers everything else, so the cursor has to sit inside it.
  const place = () => {
    const home = document.querySelector('dialog[open]') ?? document.body
    if (layer.parentNode !== home) home.append(layer)
  }

  const leave = () => {
    inside = false
    cursor.classList.remove('on', 'down')
    html.classList.remove('fx-mouse')
    wake()
  }

  function draw(now: number) {
    const dt = Math.min(now - before, 50)
    before = now
    place()
    if (moved) { cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`; moved = false }

    // Smoke
    puffs = puffs.filter((p) => now - p.born < LIFE)
    if (ctx) {
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0)
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (const p of puffs) {
        const t = Math.max(0, (now - p.born) / LIFE)
        const r = p.size * (0.45 + 0.75 * (1 - (1 - t) ** 2))
        ctx.globalAlpha = Math.min(1, t * 8) * (1 - t) ** 1.3 * 0.95
        ctx.drawImage(sprite, p.x + p.dx * t - r, p.y + p.dy * t - r, r * 2, r * 2)
      }
    }

    // Grid
    const k = 1 - Math.exp(-dt / 75)
    gx += (x - gx) * k
    gy += (y - gy) * k
    const goal = inside ? 1 : 0
    strength += (goal - strength) * (1 - Math.exp(-dt / 130))
    const still = Math.abs(x - gx) + Math.abs(y - gy) < 0.3 && Math.abs(goal - strength) < 0.005
    if (still) { gx = x; gy = y; strength = goal }
    light()

    frame = still && !puffs.length ? 0 : requestAnimationFrame(draw)
  }

  function light() {
    const boxes = sections.map((s) => s.getBoundingClientRect()) // read first, then write
    sections.forEach((s, i) => {
      const b = boxes[i]
      const near = strength > 0 && gy > b.top - 260 && gy < b.bottom + 260
      if (near) {
        s.style.setProperty('--gx', `${(gx - b.left).toFixed(1)}px`)
        s.style.setProperty('--gy', `${(gy - b.top).toFixed(1)}px`)
        s.style.setProperty('--gs', strength.toFixed(3))
        lit.add(s)
      } else if (lit.delete(s)) dim(s)
    })
  }

  const dim = (s: HTMLElement) => {
    for (const name of ['--gx', '--gy', '--gs']) s.style.removeProperty(name)
    if (!s.getAttribute('style')) s.removeAttribute('style')
  }

  on('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return leave()
    x = e.clientX
    y = e.clientY
    moved = true
    if (!inside) {
      inside = true
      if (!sections.length) sections = [...document.querySelectorAll<HTMLElement>('.pattern')]
      lastX = x; lastY = y
      if (strength < 0.01) { gx = x; gy = y }
      cursor.classList.add('on')
      html.classList.add('fx-mouse')
    }
    const far = Math.hypot(x - lastX, y - lastY)
    const count = Math.min(Math.floor(far / STEP), 10)
    for (let i = 1; i <= count; i++) {
      const part = i / count
      puffs.push({
        x: lastX + (x - lastX) * part + 16 + (Math.random() - 0.5) * 8,
        y: lastY + (y - lastY) * part + 16 + (Math.random() - 0.5) * 8,
        dx: (Math.random() - 0.5) * 22,
        dy: -8 - Math.random() * 18,
        size: 26 + Math.random() * 14,
        born: performance.now(),
      })
    }
    if (count) { lastX = x; lastY = y }
    if (puffs.length > MAX) puffs.splice(0, puffs.length - MAX)
    wake()
  })
  on('pointerover', (e) => {
    const el = e.target instanceof Element ? e.target.closest(CLICKABLE) : null
    cursor.classList.toggle('over', !!el && !el.closest('[data-placeholder]'))
  })
  on('pointerout', (e) => { if (!e.relatedTarget) leave() })
  on('pointerdown', (e) => { if (e.pointerType === 'mouse') cursor.classList.add('down') })
  on('pointerup', () => cursor.classList.remove('down'))
  on('pointercancel', () => cursor.classList.remove('down'))
  on('blur', () => cursor.classList.remove('down'))
  on('click', wake) // a click may have opened or closed the popup
  on('keyup', wake)
  on('scroll', () => { if (inside) wake() })
  on('resize', resize)
  resize()

  return () => {
    stop.abort()
    cancelAnimationFrame(frame)
    layer.remove()
    lit.forEach(dim)
    html.classList.remove('fx-mouse')
  }
}

/** One soft blue puff, drawn once and reused. */
function puffImage() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  if (g) {
    const fade = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    fade.addColorStop(0, 'rgb(47 75 222 / 1)')
    fade.addColorStop(0.4, 'rgb(47 75 222 / .55)')
    fade.addColorStop(0.75, 'rgb(47 75 222 / .12)')
    fade.addColorStop(1, 'rgb(47 75 222 / 0)')
    g.fillStyle = fade
    g.fillRect(0, 0, 64, 64)
  }
  return c
}
