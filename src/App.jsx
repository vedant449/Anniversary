import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'
import { anniversaryData as data } from './data/anniversaryData.js'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import PhotoGallery from './components/PhotoGallery.jsx'
import Timeline from './components/Timeline.jsx'
import PersonalMessage from './components/PersonalMessage.jsx'
import FinalScreen from './components/FinalScreen.jsx'

const names = `${data.fatherName} & ${data.motherName}`

export default function App() {
  const audioRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showHeartReveal, setShowHeartReveal] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const openSurprise = () => {
    setIsOpen(true)
    setShowHeartReveal(true)
    window.setTimeout(() => setShowHeartReveal(false), 1350)
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.32
      audio.currentTime = 23
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
    window.setTimeout(() => document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' }), 500)
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }
    audio.volume = 0.32
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <main id="top">
      <WelcomeScreen names={names} date={data.anniversaryDate} surpriseFrom={data.surpriseFrom} onOpen={openSurprise} isOpen={isOpen} />
      <MusicPlayer audioRef={audioRef} isPlaying={isPlaying} onToggle={toggleMusic} started={isOpen} />
      <AnimatePresence>
        {showHeartReveal && (
          <motion.div className="heart-reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} aria-hidden="true">
            <motion.span className="heart-reveal-ring" initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1.8, opacity: [0, 0.8, 0] }} transition={{ duration: 1.2, ease: 'easeOut' }} />
            <motion.div className="heart-reveal-heart" initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: [0.2, 1.1, 1], opacity: [0, 1, 0.9] }} transition={{ duration: 1.15, ease: 'easeOut' }}><Heart size={76} fill="currentColor" strokeWidth={0.8} /></motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="experience" initial={{ opacity: 0 }} animate={isOpen ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 1, delay: isOpen ? 0.28 : 0 }} aria-hidden={!isOpen}>
        <header className="site-nav">
          <a href="#top" className="nav-brand" onClick={closeMenu}><span className="brand-heart"><Heart size={14} fill="currentColor" /></span><span>A love, remembered</span></a>
          <button className="nav-menu-button" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
            <a href="#memories" onClick={closeMenu}>Memories</a>
            <a href="#journey" onClick={closeMenu}>Our journey</a>
            <a href="#message" onClick={closeMenu}>A message</a>
          </nav>
          <a href="#forever" className="nav-anniversary" onClick={closeMenu}>The anniversary <span>↗</span></a>
        </header>
        <section className="intro-band">
          <div className="intro-copy"><span className="intro-small">A silver anniversary</span><h2>25 years of<br /><em>choosing each other.</em></h2></div>
          <div className="intro-aside"><span className="intro-number">02 DEC 2001 <i /> 02 DEC 2026</span><p>For {names.replace(' & ', ' and ')},<br />with love from {data.surpriseFrom}.</p></div>
          <a className="intro-scroll" href="#memories" aria-label="Scroll to memories"><span>Scroll to remember</span><span className="scroll-line" /></a>
        </section>
        <PhotoGallery photos={data.photos} />
        <Timeline milestones={data.milestones} />
        <PersonalMessage message={data.personalMessage} signoff={data.messageSignoff} />
        <FinalScreen names={names} surpriseFrom={data.surpriseFrom} />
      </motion.div>
    </main>
  )
}