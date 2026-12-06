import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { site } from '../data/site'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-line bg-ink/80 backdrop-blur-lg' : ''}`}>
      <motion.div style={{ scaleX }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent to-accent2" />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Utama">
        <a href="#home" className="text-lg font-extrabold text-white">Afdan<span className="grad-text">.dev</span></a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="text-sm font-medium text-zinc-400 transition hover:text-white">{l}</a></li>
          ))}
          <li><a href={site.cv} download className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:border-accent/60"><Download size={15} /> Download CV</a></li>
        </ul>
        <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden px-5 pb-5 md:hidden">
            {links.map((l) => (
              <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block border-b border-line py-3 font-medium text-zinc-300">{l}</a></li>
            ))}
            <li className="pt-4"><a href={site.cv} download className="inline-flex items-center gap-2 text-sm font-semibold text-accent"><Download size={15} /> Download CV</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
