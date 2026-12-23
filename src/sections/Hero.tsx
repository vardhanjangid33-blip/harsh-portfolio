import Link from '../Link'
import { links } from '../config/links'
import meSm from '../assets/img/me-cutout-sm.webp'
import meLg from '../assets/img/me-cutout-lg.webp'

export default function Hero() {
  return (
    <section className="hero pattern" id="top">
      <div className="wrap hero-in">
        <div className="hero-text">
          <p className="hi">Hi, I'm Harsh Vardhan Jangid</p>
          <h1>
            <span className="line">I design it.</span> <span className="line">Then I build it.</span>
          </h1>
          <p className="lead">
            I'm a UI/UX and product designer from Jaipur. I turn ideas into clear, easy-to-use interfaces, and use AI
            tools to bring some of them to life, including a game.
          </p>
          <div className="btns">
            <a className="btn btn-primary" href="#work">See my work</a>
            <Link className="btn btn-soft" href={links.resume} download>Download resume</Link>
          </div>
          <p className="small">Open to product design and UI/UX roles and freelance projects</p>
        </div>
        <div className="portrait">
          <div className="arch" />
          <img src={meLg} srcSet={`${meSm} 532w, ${meLg} 1064w`} sizes="(min-width: 900px) 532px, 390px"
            width={1064} height={1200} alt="Harsh Vardhan Jangid in a dark shirt, looking at the camera" fetchPriority="high" />
          <span className="tag tag-l">Product Designer</span>
          <span className="tag tag-r">UI/UX Designer</span>
        </div>
      </div>
    </section>
  )
}
