import gsap from 'gsap'
import './cards.css'

const SHIFT = 2 // px the card glides towards the mouse, on top of its tilt

/** Gradient border around the cards in More work, following the mouse. */
export function startCards() {
  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  let lit: HTMLElement | null = null
  const tilting = new Map<HTMLElement, HTMLElement>() // card in the list → the part of it that tilts

  // The border copies the card's movement on every frame, until the card is flat again.
  const follow = () => tilting.forEach((art, li) => {
    li.style.setProperty('--tf', art.style.transform || 'none')
    if (li !== lit && !art.style.transform) tilting.delete(li)
    if (!tilting.size) gsap.ticker.remove(follow)
  })

  const light = (li: HTMLElement | null, e?: PointerEvent) => {
    if (li !== lit && lit) {
      lit.classList.remove('lit')
      // Same timing as the tilt going back (useInteractions.ts), so both end together.
      gsap.to(tilting.get(lit)!, { x: 0, y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform' })
      lit = null
    }
    if (!li || !e) return
    const art = li.querySelector<HTMLElement>('.card-img, .graphic')
    if (!art) return
    const box = li.getBoundingClientRect()
    const w = art.offsetWidth, h = art.offsetHeight
    const side = gsap.utils.clamp(-1, 1)
    gsap.to(art, {
      x: side(((e.clientX - box.left) / w) * 2 - 1) * SHIFT,
      y: side(((e.clientY - box.top) / h) * 2 - 1) * SHIFT,
      duration: 0.5, ease: 'power3.out', overwrite: 'auto',
    })
    li.style.setProperty('--mx', `${(e.clientX - box.left).toFixed(1)}px`)
    li.style.setProperty('--my', `${Math.min(e.clientY - box.top, h).toFixed(1)}px`)
    if (li === lit) return
    li.style.setProperty('--ch', `${h}px`)
    li.style.setProperty('--reach', `${Math.round(Math.max(w, h) * 0.66)}px`)
    // Start where the mouse came in, instead of sliding over from its last place.
    void li.offsetWidth
    li.classList.add('lit')
    lit = li
    if (!tilting.size) gsap.ticker.add(follow)
    tilting.set(li, art)
  }

  addEventListener('pointermove', (e) => {
    const card = mouse.matches && e.pointerType === 'mouse' && e.target instanceof Element ? e.target.closest('.card, .graphic') : null
    light(card?.closest('li') ?? null, e)
  }, { passive: true })
  addEventListener('pointerout', (e) => { if (!e.relatedTarget) light(null) })
}
