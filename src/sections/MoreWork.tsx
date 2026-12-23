import { useState, type CSSProperties } from 'react'
import Link from '../Link'
import { links } from '../config/links'
import { button, contacts, gatekeeper, type Project } from '../config/explorations'
import Slider from './Slider'
import cSm from '../assets/img/myclinic-sm.webp'
import cLg from '../assets/img/myclinic-lg.webp'
import fSm from '../assets/img/furniture-store-sm.webp'
import fLg from '../assets/img/furniture-store-lg.webp'
import hSm from '../assets/img/healthy-lifestyle-sm.webp'
import hLg from '../assets/img/healthy-lifestyle-lg.webp'
import glSm from '../assets/img/graphic-grasp-logo-sm.webp'
import glLg from '../assets/img/graphic-grasp-logo-lg.webp'

const cards = [
  { name: 'MyClinic', text: 'Appointments and patient records for small clinics, across app, website and dashboard', href: links.myclinic, sm: cSm, lg: cLg },
  { name: 'Furniture store', text: 'E-commerce website, UI/UX case study', href: links.furniture, sm: fSm, lg: fLg, crop: '0%' },
  { name: 'Healthy Lifestyle', text: 'Healthy living with the digital world', href: links.healthy, sm: hSm, lg: hLg },
]
const logo: Project = {
  name: 'Grasp logo',
  slides: [{ alt: 'Grasp logo, a looping blue and purple line, over a dark photo of sketches', thumb: glSm, sm: glLg, lg: glLg, width: 560 }],
}
const projects = [gatekeeper, logo, contacts, button]

export default function MoreWork() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section className="more pattern" id="more">
      <div className="wrap">
        <h2>More work</h2>
        <h3>UI/UX and product design</h3>
        <ul className="cards">
          {cards.map((c) => (
            <li key={c.name}>
              <Link className="card" href={c.href}>
                <span className="card-img">
                  <img src={c.lg} srcSet={`${c.sm} 572w, ${c.lg} 1143w`} sizes="(min-width: 900px) 382px, 100vw"
                    width={1143} height={858} alt="" loading="lazy" style={{ '--crop': c.crop } as CSSProperties} />
                </span>
                <strong>{c.name}</strong>
                <span className="card-text">{c.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <h3>Design Explorations</h3>
        <ul className="graphics">
          {projects.map((p) => {
            const [cover] = p.slides
            const big = p === logo ? `${cover.lg} 560w` : `${cover.sm} 720w`
            return (
              <li key={p.name}>
                <button type="button" className="graphic" aria-haspopup="dialog" onClick={() => setOpen(p)}
                  aria-label={p.slides.length > 1 ? `Open ${p.name}, ${p.slides.length} slides` : `Open larger: ${p.name}`}>
                  <img src={cover.lg} srcSet={`${cover.thumb} 320w, ${big}`} sizes="(min-width: 700px) 280px, 45vw"
                    width={560} height={700} alt={cover.alt} loading="lazy" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      {open && <Slider key={open.name} project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
