import Link from '../Link'
import { links } from '../config/links'
import clip from '../assets/ui/paperclip.svg'
import rmSm from '../assets/img/roadmate-sm.webp'
import rmLg from '../assets/img/roadmate-lg.webp'
import mtSm from '../assets/img/milktrack-sm.webp'
import mtLg from '../assets/img/milktrack-lg.webp'

const projects = [
  {
    id: 'roadmate', name: 'RoadMate', tag: 'Mobile app concept',
    title: 'Making a vehicle breakdown less stressful',
    text: "When a vehicle breaks down, drivers don't know who to trust, what it will cost, or when help will arrive. I designed an app that shows verified mechanics, upfront prices and live tracking.",
    role: 'Product Designer', href: links.roadmate, sm: rmSm, lg: rmLg,
    alt: 'Two RoadMate app screens: the home screen with nearby garages, and a list of bookings with prices',
  },
  {
    id: 'milktrack', name: 'Milk Track', tag: 'Web dashboard, solo project in 4 weeks',
    title: 'Replacing the dairy notebook with one simple dashboard',
    text: 'Small dairy owners track milk, stock and sales by hand. After interviewing a farm owner, I designed a digital notebook that shows the whole day at a glance.',
    role: 'UI/UX Designer', href: links.milktrack, sm: mtSm, lg: mtLg,
    alt: "Milk Track dashboard showing today's milk, stock, earnings and a milk report chart",
  },
]

export default function SelectedWork() {
  return (
    <section className="work pattern" id="work">
      <div className="wrap">
        <div className="head">
          <h2>Selected work</h2>
          <p className="lead">Two projects, from first questions to final screens.</p>
        </div>
        <div className="folders">
          {projects.map((p) => (
            <article className={`folder ${p.id}`} key={p.id}>
              <div className="folder-tab">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M1.5 4.2A1.7 1.7 0 0 1 3.2 2.5h4l2.2 2.7h7.4a1.7 1.7 0 0 1 1.7 1.7v8.9a1.7 1.7 0 0 1-1.7 1.7H3.2a1.7 1.7 0 0 1-1.7-1.7z"
                    stroke="#FFC94A" strokeWidth="2" strokeLinejoin="round" />
                </svg>
                {p.name}
              </div>
              <div className="folder-back">
                <div className="paper">
                  <img src={p.lg} srcSet={`${p.sm} 496w, ${p.lg} 992w`} sizes="(min-width: 900px) 496px, calc(100vw - 132px)"
                    width={992} height={794} alt={p.alt} loading="lazy" />
                </div>
                <img className="clip" src={clip} width={26} height={66} alt="" />
                <div className="folder-front">
                  <p className="ftag">{p.tag}</p>
                  <h3>{p.title}</h3>
                  <p className="ftext">{p.text}</p>
                  <div className="frow">
                    <p className="small">Role: {p.role}</p>
                    <Link className="btn btn-ink" href={p.href}>
                      View case study<span className="sr">: {p.name}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
