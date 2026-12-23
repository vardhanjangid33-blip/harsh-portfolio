import Link from '../Link'
import { links } from '../config/links'
import screen from '../assets/ui/sticky-smash-screen.svg'

export default function Play() {
  return (
    <section className="play pattern" id="play">
      <div className="wrap play-in">
        <div className="play-text">
          <p className="eyebrow">Vibe coding</p>
          <h2>Sticky Smash</h2>
          <p className="lead">
            A browser puzzle game I made with AI. Pick up a sticky note, work out where it belongs, and stick it there.
            Solve one puzzle to unlock the next.
          </p>
          <p className="lead">There are 12 levels, from Color Match and Memory Flip to the Ultimate Sticky Challenge.</p>
          <div className="play-row">
            <Link className="btn btn-ink btn-play" href={links.game}>
              <svg className="play-icon" width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
                <path d="M0 0v14l12-7z" fill="#FFC94A" />
              </svg>
              Play the game
            </Link>
            <p className="built">Built with Lovable</p>
          </div>
        </div>
        <div className="game">
          <span className="note note-pink" />
          <span className="note note-blue" />
          <div className="game-frame">
            <img src={screen} width={592} height={444} loading="lazy"
              alt="Sticky Smash start screen: Peel it. Stick it. Solve it! with four sticky notes on a board" />
          </div>
        </div>
      </div>
    </section>
  )
}
