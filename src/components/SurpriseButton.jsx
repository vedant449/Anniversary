import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'

export default function SurpriseButton({ onClick, disabled = false }) {
  return (
    <motion.button
      className="surprise-button"
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <span>Open your surprise</span>
      <Sparkles size={17} strokeWidth={1.7} aria-hidden="true" />
      <span className="button-arrow" aria-hidden="true"><ArrowDown size={15} /></span>
    </motion.button>
  )
}