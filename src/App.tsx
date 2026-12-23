import { useInteractions } from './motion/useInteractions'
import { useScrollMotion } from './motion/useScrollMotion'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import SelectedWork from './sections/SelectedWork'
import MoreWork from './sections/MoreWork'
import Play from './sections/Play'
import About from './sections/About'
import Desk from './sections/Desk'
import Contact from './sections/Contact'
import Stickers from './stickers/Stickers'

export default function App() {
  useInteractions()
  useScrollMotion()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <SelectedWork />
        <MoreWork />
        <Play />
        <About />
        <Desk />
      </main>
      <Contact />
      <Stickers />
    </>
  )
}
