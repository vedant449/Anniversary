import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Flower2, Heart, Sparkles } from 'lucide-react'

const letterContent = {
  mr: {
    title: 'प्रिय आई-बाबा... ❤️',
    paragraphs: [
      '२ डिसेंबर २००१... या दिवशी सुरू झालेला तुमच्या सहजीवनाचा सुंदर प्रवास आज २५ वर्षांचा झाला. या प्रवासात कितीतरी सुखाचे क्षण आले, अनेक आठवणी जपल्या गेल्या आणि प्रत्येक वळणावर तुम्ही एकमेकांची साथ कधीच सोडली नाही.',
      'तुमचं एकमेकांवरचं प्रेम, एकमेकांना समजून घेण्याची वृत्ती आणि प्रत्येक परिस्थितीत खंबीरपणे सोबत उभं राहणं, हेच आम्ही आयुष्यभर पाहत आलो आहोत. तुमच्यामुळेच घराला घरपण मिळालं आणि आयुष्याला प्रेमाचा खरा अर्थ कळला.',
      'तुमच्या हातून मिळालेलं प्रेम, संस्कार आणि आमच्यासाठी घेतलेले कष्ट यांची परतफेड कधीच होऊ शकणार नाही. पण तुमची मुलं म्हणून तुमच्या आयुष्याचा एक भाग असणं, हे आमच्यासाठी सर्वात मोठं भाग्य आहे.',
      'यापुढेही असंच एकमेकांच्या सोबतीने हसत राहा, फिरत राहा, नवनवीन स्वप्नं पाहत राहा आणि आयुष्याच्या प्रत्येक क्षणाचा आनंद घेत राहा. तुमच्या चेहऱ्यावरचं हास्य असंच कायम राहो, हीच मनापासून इच्छा!',
    ],
    closing: 'लग्नाच्या रौप्यमहोत्सवी वाढदिवसाच्या खूप खूप शुभेच्छा! ❤️',
    closingNote: 'तुमच्यावर किती प्रेम आहे, हे कदाचित शब्दांत कधीच सांगता येणार नाही...',
    signatureLead: 'तुमचंच, तुमच्यावर खूप प्रेम करणारं...',
    signatureNames: 'तुमची मुलं, वेदू आणि वैदू ❤️',
    toggle: 'Read in English →',
  },
  en: {
    title: 'To Our Dearest Mom & Dad ❤️',
    paragraphs: [
      'On your 25th wedding anniversary, we want to celebrate the love and partnership you have built since 2 December 2001.',
      'Your kindness, patience, and the way you stand by each other have made our family feel loved and strong. We feel lucky to call you our parents, and grateful for everything you have given us.',
      "Here's to all the memories behind you and the beautiful years ahead. May you keep laughing, dreaming, and choosing each other every day.",
    ],
    closing: 'Happy Silver Anniversary. We love you more than words can say. ❤️',
    signatureLead: 'With all our love,',
    signatureNames: 'Your children, Vedu & Vaidu ❤️',
    toggle: '← मराठीत वाचा',
  },
}

const ornaments = [
  { className: 'letter-heart-one', left: '12%', top: '18%', size: 15, delay: 0 },
  { className: 'letter-heart-two', left: '86%', top: '22%', size: 12, delay: 1.2 },
  { className: 'letter-heart-three', left: '82%', top: '79%', size: 14, delay: 0.6 },
]

export default function PersonalMessage() {
  const [language, setLanguage] = useState('mr')
  const shouldReduceMotion = useReducedMotion()
  const letter = letterContent[language]

  return (
    <section className={`message-section section-pad message-language-${language}`} id="message">
      <div className="letter-ornaments" aria-hidden="true">
        <Flower2 className="letter-flower letter-flower-left" />
        <Flower2 className="letter-flower letter-flower-right" />
        {ornaments.map((ornament) => (
          <motion.span
            className={`letter-heart ${ornament.className}`}
            key={ornament.className}
            style={{ left: ornament.left, top: ornament.top }}
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0], opacity: [0.45, 0.82, 0.45] }}
            transition={{ duration: 3.8, delay: ornament.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart size={ornament.size} fill="currentColor" strokeWidth={1} />
          </motion.span>
        ))}
        <Sparkles className="letter-sparkle letter-sparkle-left" />
        <Sparkles className="letter-sparkle letter-sparkle-right" />
      </div>

      <motion.div
        className="message-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="eyebrow letter-eyebrow">A silver anniversary · 25 years</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="letter-copy"
            key={language}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeOut' }}
          >
            <h2 className="letter-title">{letter.title}</h2>
            <div className="message-rule" aria-hidden="true"><span /><Heart size={14} fill="currentColor" /><span /></div>
            <div className="letter-paragraphs">
              {letter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <p className="letter-closing">{letter.closing}</p>
            {letter.closingNote && <p className="letter-closing-note">{letter.closingNote}</p>}
            <motion.div
              className="letter-signature"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : 0.16 }}
            >
              <p className="letter-signature-lead">{letter.signatureLead}</p>
              <p className="letter-signature-names">{letter.signatureNames}</p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.button
          className="letter-language-toggle"
          type="button"
          onClick={() => setLanguage((current) => current === 'mr' ? 'en' : 'mr')}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.035, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          aria-label={language === 'mr' ? 'Read in English' : 'Read in Marathi'}
        >
          {letter.toggle}
        </motion.button>
      </motion.div>
    </section>
  )
}