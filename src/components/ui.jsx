import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
    {children}
  </motion.div>
)

export const Section = ({ id, eyebrow, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
    <Reveal className="mb-12">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
    </Reveal>
    {children}
  </section>
)

export const useTyping = (words, speed = 70, pause = 1400) => {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del && text === w) return setDel(true)
      if (del && text === '') { setDel(false); return setI(i + 1) }
      setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1))
    }, !del && text === w ? pause : del ? speed / 2 : speed)
    return () => clearTimeout(t)
  }, [text, del, i, words, speed, pause])
  return text
}

export const btn = {
  primary: 'inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:shadow-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent',
  ghost: 'glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent',
}
