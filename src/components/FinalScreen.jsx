import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

const sparkles = Array.from({ length: 16 }, (_, index) => ({
  left: `${8 + ((index * 37) % 84)}%`,
  top: `${10 + ((index * 53) % 76)}%`,
  delay: `${(index % 7) * 0.31}s`,
}))

export default function FinalScreen({ names, surpriseFrom }) {
  return (
    <footer className="final-screen" id="forever">
      <div className="final-grain" />
      {sparkles.map((sparkle, index) => <Sparkles key={index} className="final-sparkle" size={index % 3 === 0 ? 13 : 9} style={sparkle} aria-hidden="true" />)}
      <motion.div className="final-content" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1 }}>
        <p className="eyebrow">25 years down, forever to go</p>
        <h2>Here’s to <em>Forever...</em></h2>
        <p className="final-names">{names.split(' & ')[0]} <Heart size={19} fill="currentColor" strokeWidth={1} /> {names.split(' & ')[1]}</p>
        <p className="final-words">Happy Silver Anniversary!</p>
        <span className="final-divider"><i /><Heart size={11} fill="currentColor" /><i /></span>
        <p className="final-footnote">Loved beyond words. Today and always.</p>
      </motion.div>
      <div className="final-bottomline"><span>With love, {surpriseFrom}</span><a href="#top" aria-label="Back to the beginning">Back to the beginning ↑</a></div>
    </footer>
  )
}