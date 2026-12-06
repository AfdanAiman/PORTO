import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Projects, Timeline } from './components/Sections'
import { Contact, Footer } from './components/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[100] grid place-items-center bg-ink">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="h-10 w-10 rounded-full border-2 border-accent/20 border-t-accent" />
          </motion.div>
        )}
      </AnimatePresence>
      {/* background halus */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }} className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[120px]" />
        <motion.div animate={{ x: [0, -50, 0], y: [0, -50, 0] }} transition={{ repeat: Infinity, duration: 26, ease: 'easeInOut' }} className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-accent2/10 blur-[130px]" />
      </div>
      <Navbar />
      <main><Hero /><About /><Skills /><Projects /><Timeline /><Contact /></main>
      <Footer />
    </>
  )
}
