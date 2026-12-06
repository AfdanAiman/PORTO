import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { site } from '../data/site'
import { btn, useTyping } from './ui'
import Socials from './Socials'

export default function Hero() {
  const typed = useTyping(site.typing)
  const initials = site.name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 md:grid-cols-[1.2fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="mb-3 text-lg text-zinc-400">Hello, I'm</p>
        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl">{site.name}</h1>
        <p className="mt-4 h-8 text-lg font-semibold sm:text-2xl">
          <span className="grad-text">{typed}</span><span className="ml-0.5 animate-pulse text-accent">|</span>
        </p>
        <p className="mt-2 text-sm text-zinc-500">{site.role}</p>
        <p className="mt-6 max-w-xl leading-relaxed text-zinc-400">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className={btn.primary}>Explore My Work <ArrowDown size={16} /></a>
          <a href={site.cv} download className={btn.ghost}><Download size={16} /> Download CV</a>
        </div>
        <Socials className="mt-8" />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="mx-auto w-full max-w-sm md:ml-auto md:mr-0">
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/40 to-accent2/30 blur-2xl" />
          <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem] p-2">
            {site.photo ? (
              <img src={site.photo} alt={`Foto ${site.name}`} className="h-full w-full rounded-3xl object-cover object-left" />
            ) : (
              <div className="grid h-full w-full place-items-center rounded-3xl bg-gradient-to-br from-panel to-zinc-900">
                <span className="grad-text text-8xl font-extrabold">{initials}</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}