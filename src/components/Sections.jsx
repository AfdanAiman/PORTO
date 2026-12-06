import { motion } from 'framer-motion'
import { Code2, Layout, Server, Database, Wrench, ExternalLink, Github, GraduationCap, FolderGit2, Layers } from 'lucide-react'
import { site } from '../data/site'
import { Reveal, Section } from './ui'

const icons = { Code2, Layout, Server, Database, Wrench }

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Mengenal saya lebih dekat">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="glass rounded-3xl p-8">
            <GraduationCap className="mb-4 text-accent" size={30} />
            <h3 className="text-xl font-bold text-white">Universitas Muhammadiyah Yogyakarta</h3>
            <p className="mt-1 text-zinc-400">S-1 Teknologi Informasi, Fakultas Teknik</p>
            <p className="mt-1 text-sm text-zinc-500">2024 – Sekarang · {site.location}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-4 leading-relaxed text-zinc-400">{site.about.map((p) => <p key={p}>{p}</p>)}</div>
          <h4 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-zinc-500">Fokus belajar</h4>
          <div className="flex flex-wrap gap-2">
            {site.focus.map((f) => <span key={f} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent">{f}</span>)}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Skills & Technologies">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.skills.map((s, i) => {
          const Icon = icons[s.icon] || Layers
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-accent/40">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Icon size={20} /></div>
                <h3 className="mb-3 font-semibold text-white">{s.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((t) => <span key={t} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-zinc-300">{t}</span>)}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Karya & proyek saya">
      <div className="grid gap-6 md:grid-cols-2">
        {site.projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <motion.article whileHover={{ y: -6 }} className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition hover:border-accent/40">
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-accent/20 via-panel to-accent2/20">
                {p.image ? (
                  <img src={p.image} alt={`Tampilan ${p.title}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="grid h-full place-items-center text-accent/70"><FolderGit2 size={46} /></div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="rounded-md bg-accent/10 px-2 py-0.5 text-xs text-accent">{t}</span>)}
                </div>
                {(p.demo || p.source) && (
                  <div className="mt-5 flex gap-4 text-sm font-semibold">
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white hover:text-accent"><ExternalLink size={15} /> Live Demo</a>}
                    {p.source && <a href={p.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"><Github size={15} /> Source Code</a>}
                  </div>
                )}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Timeline() {
  return (
    <Section id="experience" eyebrow="Journey" title="Education & Experience">
      <ol className="relative ml-3 border-l border-line">
        {site.timeline.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.06}>
            <li className="mb-10 ml-8">
              <span className="absolute -left-[17px] grid h-8 w-8 place-items-center rounded-full border border-accent/40 bg-ink text-accent">
                {t.type === 'education' ? <GraduationCap size={15} /> : <FolderGit2 size={15} />}
              </span>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t.period}</p>
              <h3 className="mt-1 text-lg font-bold text-white">{t.title}</h3>
              <p className="text-sm text-zinc-500">{t.place}</p>
              <p className="mt-2 text-zinc-400">{t.desc}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
