import type { CSSProperties } from 'react'
import flower from '../assets/ui/flower-artboard.svg'

const steps = [
  ['The Beginning', 'Video editing'], ['Exploring Tech', 'Development'], ['Creative Evolution', 'Graphic design'],
  ['Design Direction', 'UI/UX & product design'], ['Beyond Design', 'Vibe coding'],
]
const chips: [string, string, number][] = [
  ['User interviews', 'white', -3], ['Personas', 'ink', 2], ['User flows', 'blue', 3], ['Wireframes', 'white', -2],
  ['Interface design', 'pink', -2], ['Design systems', 'white', 2], ['User-centered design', 'ink', -1.5],
]
// Label positions are measured from the middle of the card: desktop x, mobile x, y
const cursors: [string, string, number, number, number][] = [
  ['Figma', 'var(--note-pink)', -148, -135, -31], ['Illustrator', 'var(--accent)', 60, 57, 9],
  ['Photoshop', 'var(--note-blue)', -152, -139, 133], ['Notion', 'var(--soft)', 90, 84, 146],
  ['Miro', 'var(--green)', -18, -16, 206], ['Canva', 'var(--soft)', 103, 80, 201],
]
// Row starting points match the design: the first and last tools are cut by the card edge
const rows: [number, string[]][] = [
  [0, ['ChatGPT', 'Claude', 'Lovable', 'Google AI Studio']],
  [-90, ['Gemini', 'Perplexity', 'Figma AI', 'Notion']],
  [-44, ['Miro AI', 'Canva AI', 'Deepgram']],
]
const v = (o: Record<string, string | number>) => o as CSSProperties

export default function About() {
  return (
    <section className="about pattern" id="about">
      <div className="wrap">
        <div className="about-top">
          <h2>It Started With Creativity. It Grew Into Something More.</h2>
          <div className="about-text">
            <p className="lead">
              I started by editing videos in 12th grade. During my BCA I learned to build web pages, and then graphic
              design showed me how to make them look right.
            </p>
            <p className="lead">
              But I wanted to know why people use things the way they do. That question led me to UI/UX and product
              design. Now I'm learning to turn my designs into working websites and apps with AI.
            </p>
          </div>
        </div>

        <ol className="journey" aria-label="My journey">
          {steps.map(([label, title]) => (
            <li key={label}>
              <span className="fill" aria-hidden="true" />
              <svg className="tick" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="14" fill="#14182B" />
                <path d="m8.5 14.5 3.8 3.8 7.4-8" stroke="#7BDDA4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="small">{label}</span>
              <strong>{title.startsWith('UI/UX') ? <>UI/UX &amp; <span className="nowrap">product design</span></> : title}</strong>
            </li>
          ))}
        </ol>

        <div className="skills">
          <article className="skill skill-do">
            <div className="skill-card">
              <h3>What I do</h3>
              <p>I find out what people need, then design it with them in mind.</p>
              <ul className="chips">
                {chips.map(([t, c, r]) => <li key={t} className={`chip ${c}`} style={v({ '--r': `${r}deg` })}>{t}</li>)}
              </ul>
            </div>
          </article>
          <article className="skill skill-design">
            <div className="skill-card">
              <h3>What I design with</h3>
              <p>The tools open on my screen while an idea takes shape.</p>
              <img className="flower" src={flower} width={320} height={270} alt="" loading="lazy" />
              <ul>
                {cursors.map(([t, c, x, mx, y]) => (
                  <li key={t} className="cursor" style={v({ '--c': c, '--x': `${x}px`, '--mx': `${mx}px`, '--y': `${y}px` })}>
                    <svg width="20" height="21" viewBox="0 0 20 21" aria-hidden="true">
                      <path d="M1.5 1.5 18.5 8.5 11.5 11.5 8 19.5z" fill={c} stroke="#14182B" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <article className="skill skill-build">
            <div className="skill-card">
              <h3>What I build with</h3>
              <p>I use AI-powered tools to transform design concepts into functional websites, prototypes and digital products.</p>
              <div className="rows">
                {rows.map(([x, tools], i) => (
                  <ul className="row" key={i} style={v({ '--x': `${x}px` })}>
                    {tools.map((t, j) => <li key={j}>{t}</li>)}
                  </ul>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
