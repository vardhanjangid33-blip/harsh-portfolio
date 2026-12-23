export default function Nav() {
  return (
    <header className="nav pattern">
      <div className="wrap nav-in">
        <a className="logo" href="#top">Harsh</a>
        <nav aria-label="Main">
          <a className="tlink" href="#work">Work</a>
          <a className="tlink" href="#play">Play</a>
          <a className="tlink" href="#about">About</a>
        </nav>
        <a className="btn btn-nav" href="#contact">
          Let's talk
          <svg className="arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1.5 10.5 10 2M3 1.8h7.2V9" stroke="#FFC94A" strokeWidth="2" />
          </svg>
        </a>
      </div>
    </header>
  )
}
