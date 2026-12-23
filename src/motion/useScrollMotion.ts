import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { poseFolder } from './useInteractions'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const all = (s: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(s)]
const one = (s: string) => document.querySelector<HTMLElement>(s)!
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * Entrances. The page is complete without this file: it only hides things that are still
 * below the screen, just before they arrive, and shows each one once.
 */
export function useScrollMotion() {
  useGSAP(() => {
    const seen = new WeakSet<Element>()
    const mm = gsap.matchMedia()

    /** Things already on screen (for example after a reload) are left alone. */
    const waiting = (el: Element) => {
      if (seen.has(el)) return false
      if (el.getBoundingClientRect().top >= innerHeight) return true
      seen.add(el)
      return false
    }

    /** Plays a timeline once, when `el` arrives. `shift` undoes a starting offset of the element itself. */
    const play = (tl: gsap.core.Timeline, el: Element, line = 80, shift = 0) =>
      ScrollTrigger.create({
        trigger: el, start: `top-=${shift} ${line}%`, once: true,
        onEnter: () => { seen.add(el); tl.play() },
      })

    /** A row of similar things arrives one after another. */
    const arrive = (els: HTMLElement[], from: (i: number) => gsap.TweenVars, to: gsap.TweenVars, gap: number, shift = 0) => {
      const list = els.filter(waiting)
      if (!list.length) return
      list.forEach((el) => gsap.set(el, { opacity: 0, ...from(els.indexOf(el)) }))
      ScrollTrigger.batch(list, {
        start: `top-=${shift} 88%`, once: true, interval: 0.06,
        onEnter: (group) => {
          group.forEach((el) => seen.add(el))
          gsap.to(group, { opacity: 1, y: 0, rotation: 0, stagger: gap, clearProps: 'transform,opacity', ...to })
        },
      })
    }

    // ── Less motion: simple fades, everything already in its place ──
    mm.add('(prefers-reduced-motion: reduce)', () => {
      arrive(all('.folder, .cards li, .graphics li, .game, .journey, .skill'), () => ({}), { duration: 0.4, ease: 'none' }, 0)
    })

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 1248px)', small: '(max-width: 899px)', mouse: '(hover: hover) and (min-width: 900px)', touch: '(hover: none)' },
      (ctx, contextSafe) => {
        const { motion, wide, small, mouse, touch } = ctx.conditions as Record<string, boolean>
        if (!motion) return
        const cleanups: (() => void)[] = []

        hero()
        if (mouse) tagsFollowMouse()
        work()
        stickySmash()
        journey()
        skills()
        return () => cleanups.forEach((fn) => fn())

        // ── Hero: heading, arch, photo, tags. About 1.2 seconds. ──
        function hero() {
          const html = document.documentElement
          // "intro" is set in index.html. If it is gone, loading took too long and the hero is already showing.
          if (!html.classList.contains('intro')) return
          html.classList.remove('intro') // first, so GSAP reads the finished look as the end point
          const portrait = one('.portrait')
          const photo = one('.portrait img') as HTMLImageElement
          const tags = all('.tag')

          const text = gsap.timeline({ paused: true })
            .from('.hero .line', { y: 36, opacity: 0, duration: 0.45, ease: 'power3.out', stagger: 0.13 })
          const picture = gsap.timeline({ paused: true })
            .from('.arch', { yPercent: 101, duration: 0.5, ease: 'power3.out' }, 0)
            .from(photo, { yPercent: 101, duration: 0.5, ease: 'power3.out' }, 0.25)
            .from(photo, { scale: 0.88, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)' }, 0.25)
            .from(tags, { opacity: 0, duration: 0.12, stagger: 0.13, ease: 'none' }, 0.62)
            .from(tags, { scale: 1.35, rotation: '+=10', duration: 0.4, stagger: 0.13, ease: 'back.out(2.2)' }, 0.62)
          const ready = Promise.race([Promise.all([photo.decode().catch(() => {}), document.fonts.ready]), wait(500)])
          ready.then(contextSafe!(() => {
            text.play()
            if (portrait.getBoundingClientRect().top < innerHeight * 0.8) picture.delay(0.25).restart(true)
            else ScrollTrigger.create({ trigger: portrait, start: 'top 75%', once: true, onEnter: () => picture.play() })
          }) as () => void)
        }

        // ── Tags move a few pixels with the mouse. The photo stays still. ──
        function tagsFollowMouse() {
          const section = one('.hero')
          const move = all('.tag').map((tag, i) => {
            const reach = i ? -7 : 9
            const x = gsap.quickTo(tag, 'x', { duration: 0.5, ease: 'power2.out' })
            const y = gsap.quickTo(tag, 'y', { duration: 0.5, ease: 'power2.out' })
            return (px: number, py: number) => { x(px * reach); y(py * reach * 0.7) }
          })
          const follow = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return
            const r = section.getBoundingClientRect()
            move.forEach((m) => m(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1))
          }
          const back = () => move.forEach((m) => m(0, 0))
          section.addEventListener('pointermove', follow, { passive: true })
          section.addEventListener('pointerleave', back)
          cleanups.push(() => {
            section.removeEventListener('pointermove', follow)
            section.removeEventListener('pointerleave', back)
          })
        }

        // ── Selected work and More work ──
        function work() {
          const folders = all('.folder')
          if (small || touch) {
            // No hover on phones, so the paper slides up once by itself in the middle of the screen.
            folders.filter(waiting).forEach((folder) => {
              ScrollTrigger.create({
                trigger: folder.querySelector('.paper'), start: 'center-=90 55%', once: true,
                onEnter: () => gsap.timeline()
                  .call(poseFolder, [folder, true, 0.35], 0.35)
                  .call(poseFolder, [folder, false, 0.35], 1.3),
              })
            })
          }
          arrive(folders, () => ({ y: 90 }), { duration: 0.65, ease: 'power3.out' }, 0.16, 90)
          const settle = { duration: 0.55, ease: 'back.out(1.7)' }
          const tilt = (i: number) => ({ y: 44, rotation: i % 2 ? 3 : -3 })
          arrive(all('.cards li'), tilt, settle, 0.1, 44)
          arrive(all('.graphics li'), tilt, settle, 0.08, 44)
        }

        // ── Sticky Smash: two notes stick, then the screen lands ──
        function stickySmash() {
          const game = one('.game')
          if (!waiting(game)) return
          const tl = gsap.timeline({ paused: true })
          all('.note').forEach((note, i) => {
            const at = i * 0.16
            tl.from(note, { opacity: 0, duration: 0.12, ease: 'none' }, at)
              .from(note, {
                scale: 1.45, rotation: i ? '-=22' : '+=22', y: -26, duration: 0.45, ease: 'back.out(1.8)',
                transformOrigin: i ? '0% 100%' : '100% 0%',
              }, at)
          })
          tl.from('.game-frame', { opacity: 0, duration: 0.15, ease: 'none' }, 0.42)
            .from('.game-frame', { y: -46, scale: 1.04, duration: 0.5, ease: 'back.out(1.5)' }, 0.42)
          play(tl, game, 72)
        }

        // ── Journey: the levels unlock in order and stay unlocked ──
        function journey() {
          const steps = all('.journey li')
          if (!waiting(one('.journey'))) return
          let free = 0 // earliest time the next step may start, so a fast scroll still unlocks in order
          steps.forEach((step, i) => {
            step.classList.add('locked')
            const fill = step.querySelector('.fill')
            const tick = step.querySelector('.tick')
            gsap.set(fill, { opacity: 0 })
            const tl = gsap.timeline({ paused: true })
              .to(fill, { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0)
              .call(() => step.classList.remove('locked'), [], 0.18)
              .fromTo(tick, { opacity: 1, scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }, 0.1)
              .to(tick, { opacity: 0, duration: 0.3, ease: 'none' }, 0.85)
            ScrollTrigger.create({
              trigger: small ? step : one('.journey'), start: `top ${small ? 78 : 82 - i * 9}%`, once: true,
              onEnter: () => {
                seen.add(one('.journey'))
                const now = gsap.ticker.time
                const start = Math.max(now, free)
                free = start + 0.18
                gsap.delayedCall(start - now, () => tl.play())
              },
            })
          })
          cleanups.push(() => steps.forEach((s) => s.classList.remove('locked')))
        }

        // ── Skill cards ──
        function skills() {
          const row = one('.skills')
          const cards = all('.skill')
          const chips = (tl: gsap.core.Timeline, at: number) =>
            tl.from('.chip', { scale: 0, duration: 0.35, ease: 'back.out(2)', stagger: 0.06 }, at)
          const cursors = (tl: gsap.core.Timeline, at: number) => {
            const start = [[90, 120], [-120, 90], [110, -90], [-130, -60], [60, -130], [-150, -40]]
            all('.cursor').forEach((c, i) => {
              tl.from(c, { opacity: 0, duration: 0.15, ease: 'none' }, at + i * 0.08)
                .from(c, { x: start[i][0], y: start[i][1], duration: 0.65, ease: 'power2.inOut' }, at + i * 0.08)
            })
          }

          if (wide) {
            if (waiting(row)) {
              const tl = gsap.timeline({ paused: true })
              const middle = row.offsetWidth / 2
              cards.forEach((card, i) =>
                tl.from(card, { x: middle - (card.offsetLeft - row.offsetLeft + card.offsetWidth / 2), y: 24, rotation: (i - 1) * 5, duration: 0.7, ease: 'back.out(1.15)' }, 0))
              chips(tl, 0.5)
              cursors(tl, 0.9)
              play(tl, row, 72)
            }
          } else {
            cards.filter(waiting).forEach((card, i) => {
              const tl = gsap.timeline({ paused: true })
                .from(card, { opacity: 0, duration: 0.2, ease: 'none' }, 0)
                .from(card, { y: 50, rotation: i % 2 ? 7 : -7, duration: 0.6, ease: 'back.out(1.4)' }, 0)
              if (card.matches('.skill-do')) chips(tl, 0.35)
              if (card.matches('.skill-design')) cursors(tl, 0.35)
              play(tl, card, 82, 50)
            })
          }

          // The tool rows move only while the page moves, far enough to show every tool.
          all('.row').forEach((r, i) => {
            const card = r.closest<HTMLElement>('.skill-card')!
            const rest = () => parseFloat(getComputedStyle(r).marginLeft)
            const first = () => -rest()
            const last = () => card.offsetWidth - r.offsetWidth - rest()
            gsap.fromTo(r, { x: i % 2 ? last : first }, {
              x: i % 2 ? first : last, ease: 'none',
              scrollTrigger: { trigger: r.parentElement, start: 'bottom 97%', end: 'top 12%', scrub: true, invalidateOnRefresh: true },
            })
          })
        }
      },
    )

    document.fonts.ready.then(() => ScrollTrigger.refresh())
  })
}
