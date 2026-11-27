import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

function PhotoPlaceholder({ className = '' }) {
  return (
    <span className={`photo-placeholder ${className}`} aria-hidden="true">
      <span className="placeholder-sun" />
      <span className="placeholder-hill hill-back" />
      <span className="placeholder-hill hill-front" />
      <span className="placeholder-caption">Your photo goes here</span>
    </span>
  )
}

function PhotoTile({ photo, index, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <motion.button
      className={`photo-tile photo-${photo.tone}`}
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Enlarge photo: ${photo.caption}`}
      whileHover={{ y: -7, rotate: index % 2 ? 0.8 : -0.8 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      layoutId={`photo-${index}`}
    >
      {!imageFailed && <img src={`/images/${photo.file}`} alt={photo.alt} loading="lazy" onError={() => setImageFailed(true)} />}
      {imageFailed && <PhotoPlaceholder />}
      <span className="photo-overlay" aria-hidden="true" />
      <span className="photo-caption"><span>{photo.caption}</span><span className="photo-index">0{index + 1}</span></span>
    </motion.button>
  )
}

function LightboxPhoto({ photo, index }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <motion.figure className="lightbox-figure" layoutId={`photo-${index}`}>
      {!imageFailed && <img src={`/images/${photo.file}`} alt={photo.alt} onError={() => setImageFailed(true)} />}
      {imageFailed && <PhotoPlaceholder className={`lightbox-placeholder photo-${photo.tone}`} />}
      <figcaption>{photo.caption}</figcaption>
    </motion.figure>
  )
}

export default function PhotoGallery({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (activeIndex === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % photos.length)
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('lightbox-open')
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('lightbox-open')
    }
  }, [activeIndex, photos.length])

  return (
    <section className="gallery-section section-pad" id="memories">
      <div className="section-heading gallery-heading">
        <motion.p className="eyebrow ink-eyebrow" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>A lifetime, in little pieces</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }}>The <em>beautiful</em> bits</motion.h2>
        <p className="section-intro">A few glimpses of the love, laughter, and life you’ve built together.</p>
      </div>
      <div className="photo-grid">
        {photos.map((photo, index) => <PhotoTile key={photo.file} photo={photo} index={index} onOpen={setActiveIndex} />)}
      </div>
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveIndex(null)}>
            <button className="lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close photo"><X /></button>
            <button className="lightbox-arrow lightbox-prev" type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + photos.length) % photos.length) }}><ArrowLeft /></button>
            <div onClick={(event) => event.stopPropagation()}>
              <LightboxPhoto photo={photos[activeIndex]} index={activeIndex} />
            </div>
            <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % photos.length) }}><ArrowRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}