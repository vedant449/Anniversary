import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Timeline({ milestones }) {
  return (
    <section className="journey-section section-pad" id="journey">
      <div className="section-heading journey-heading">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Every year, a new chapter</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }}>Our Beautiful <em>Journey</em><span className="heading-heart">♥</span></motion.h2>
      </div>
      <div className="timeline">
        <div className="timeline-line" />
        {milestones.map((milestone, index) => (
          <motion.article className={`timeline-item${index % 2 ? ' timeline-right' : ''}`} key={`${milestone.year}-${milestone.title}`} initial={{ opacity: 0, x: index % 2 ? 32 : -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.65, delay: 0.05 }}>
            <span className="timeline-dot"><Heart size={11} fill="currentColor" /></span>
            <div className="timeline-card">
              <span className="timeline-year">{milestone.year}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.detail}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}