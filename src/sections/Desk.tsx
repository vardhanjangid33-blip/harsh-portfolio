import { useRef, type CSSProperties } from 'react'
import { boards, deskItems } from '../config/desk'
import { useDesk } from '../motion/useDesk'
import phoneSvg from '../assets/desk/phone.svg?raw'

// Positions are percentages of the board, so everything stays exact at any board size.
const pct = (n: number, of: number) => `${+((n / of) * 100).toFixed(4)}%`
const [DW, DH] = boards.desktop
const [MW, MH] = boards.mobile

// The pink character (its body and two eyes) is grouped so it can jump. The artwork is unchanged.
const phone = phoneSvg.replace(/(<path [^>]*fill="#FF6FAE"\/>\s*<path [^>]*\/>\s*<path [^>]*\/>)/, '<g class="jumper">$1</g>')

/** Extra parts that only show during a surprise */
const extras: Record<string, React.ReactNode> = {
  macbook: <span className="glow" />,
  'sticky-note': <span className="flap" />,
}

export default function Desk() {
  const hold = useRef<HTMLDivElement>(null)
  const { tidy } = useDesk(hold)

  return (
    <div className="desk-hold" id="desk" ref={hold}>
      <section className="desk pattern" aria-labelledby="desk-title">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 id="desk-title">My desk, please touch</h2>
              <p className="lead">Drag things around. This is what I'm into when I'm not designing.</p>
            </div>
            <div className="desk-actions">
              <button type="button" className="btn btn-line" onClick={tidy}>Tidy the desk</button>
              <p className="hint">Hold an item to move it</p>
            </div>
          </div>
          <p className="sr" id="desk-help">Use the arrow keys to move an item.</p>
          <div className="board" role="group" aria-labelledby="desk-title" aria-describedby="desk-help">
            {deskItems.map(({ id, name, src, desktop: d, mobile: m }) => (
              <button type="button" className="item" key={id} data-id={id} aria-label={name}
                style={{
                  '--w': pct(d[0], DW), '--h': pct(d[1], DH), '--l': pct(d[2], DW), '--t': pct(d[3], DH), '--r': `${d[4]}deg`,
                  '--mw': pct(m[0], MW), '--mh': pct(m[1], MH), '--ml': pct(m[2], MW), '--mt': pct(m[3], MH), '--mr': `${m[4]}deg`,
                } as CSSProperties}>
                {id === 'pencil' && <span className="stroke" />}
                <span className="art">
                  {id === 'phone'
                    ? <span className="inline-art" dangerouslySetInnerHTML={{ __html: phone }} />
                    : <img src={src} width={d[0]} height={d[1]} alt="" loading="lazy" draggable={false} />}
                  {extras[id]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
