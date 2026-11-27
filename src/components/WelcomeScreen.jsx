import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import SurpriseButton from './SurpriseButton.jsx'

const floatingHearts = [
  { left: '12%', top: '25%', size: 12, delay: '0s' },
  { left: '20%', top: '69%', size: 9, delay: '1.3s' },
  { left: '81%', top: '24%', size: 10, delay: '.7s' },
  { left: '88%', top: '63%', size: 13, delay: '1.8s' },
  { left: '69%', top: '78%', size: 8, delay: '.3s' },
  { left: '32%', top: '17%', size: 8, delay: '2.1s' },
]

export default function WelcomeScreen({ names, date, surpriseFrom, onOpen, isOpen }) {
  return (
    <motion.section
      className="welcome-screen"
      aria-label="Anniversary welcome"
      aria-hidden={isOpen}
      initial={{ opacity: 1, y: 0 }}
      animate={isOpen ? { opacity: 0, y: -36, scale: 1.025, pointerEvents: 'none' } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="welcome-orbit orbit-one" />
      <div className="welcome-orbit orbit-two" />
      <div className="welcome-grain" />
      <div className="floating-hearts" aria-hidden="true">
        {floatingHearts.map((heart, index) => <Heart key={index} className="floating-heart" size={heart.size} fill="currentColor" style={{ left: heart.left, top: heart.top, '--float-delay': heart.delay }} />)}
      </div>
      <div className="welcome-topline"><span>Celebrating 25 years of love</span><span>{date}</span></div>
      <div className="welcome-content">
        <motion.div className="welcome-mark" initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <span className="mark-line" /><Heart size={16} fill="currentColor" strokeWidth={1} /><span className="mark-line" />
        </motion.div>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>For the two who taught us love</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8 }}>
          Happy <em>Anniversary</em><span className="heading-heart">♥</span>
        </motion.h1>
        <motion.p className="welcome-names" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>{names}</motion.p>
        <motion.p className="welcome-copy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}>
          Another year of love, laughter, togetherness<br className="desktop-break" /> and beautiful memories.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          <SurpriseButton onClick={onOpen} disabled={isOpen} />
        </motion.div>
      </div>
      <div className="welcome-bottom"><Sparkles size={13} /><span>With love, {surpriseFrom}</span><Sparkles size={13} /></div>
    </motion.section>
  )
}