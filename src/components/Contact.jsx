import { useState } from 'react'
import { ArrowUp, CheckCircle2, AlertCircle, Info, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { site } from '../data/site'
import { Reveal, Section, btn } from './ui'
import Socials from './Socials'

const field = 'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent'
const empty = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Nama minimal 2 karakter.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Format email tidak valid.'
    if (f.subject.trim().length < 3) e.subject = 'Subjek minimal 3 karakter.'
    if (f.message.trim().length < 10) e.message = 'Pesan minimal 10 karakter.'
    setErr(e)
    return !Object.keys(e).length
  }

  const submit = async (ev) => {
    ev.preventDefault()
    setStatus(null)
    if (!validate()) return
    if (!site.formEndpoint) {
      // Tanpa backend: buka aplikasi email dengan isi pesan terisi (jujur, bukan pura-pura terkirim).
      const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(f.subject)}&body=${body}`
      setStatus({ type: 'info', msg: 'Aplikasi email Anda dibuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan.' })
      return
    }
    setBusy(true)
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error()
      setStatus({ type: 'ok', msg: 'Pesan berhasil dikirim. Terima kasih!' }); setF(empty)
    } catch {
      setStatus({ type: 'fail', msg: `Pesan gagal dikirim. Silakan coba lagi atau email langsung ke ${site.email}.` })
    } finally { setBusy(false) }
  }

  const S = { ok: [CheckCircle2, 'text-emerald-400'], fail: [AlertCircle, 'text-red-400'], info: [Info, 'text-accent'] }
  const Err = ({ k }) => err[k] ? <p className="mt-1 text-xs text-red-400">{err[k]}</p> : null

  return (
    <Section id="contact" eyebrow="Contact" title="Mari terhubung">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="mb-8 leading-relaxed text-zinc-400">Terbuka untuk kesempatan kerja praktik, magang, dan kolaborasi proyek. Silakan hubungi saya lewat form atau kontak berikut.</p>
          <ul className="space-y-4 text-sm">
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white"><Mail size={18} className="text-accent" /> {site.email}</a></li>
            {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white"><MessageCircle size={18} className="text-accent" /> WhatsApp</a></li>}
            <li className="flex items-center gap-3"><MapPin size={18} className="text-accent" /> {site.location}</li>
          </ul>
          <Socials className="mt-8" />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="name" className="sr-only">Nama</label><input id="name" className={field} placeholder="Nama" value={f.name} onChange={set('name')} /><Err k="name" /></div>
              <div><label htmlFor="email" className="sr-only">Email</label><input id="email" type="email" className={field} placeholder="Email" value={f.email} onChange={set('email')} /><Err k="email" /></div>
            </div>
            <div><label htmlFor="subject" className="sr-only">Subjek</label><input id="subject" className={field} placeholder="Subjek" value={f.subject} onChange={set('subject')} /><Err k="subject" /></div>
            <div><label htmlFor="message" className="sr-only">Pesan</label><textarea id="message" rows={5} className={`${field} resize-none`} placeholder="Pesan Anda" value={f.message} onChange={set('message')} /><Err k="message" /></div>
            <button type="submit" disabled={busy} className={`${btn.primary} disabled:opacity-60`}><Send size={16} /> {busy ? 'Mengirim…' : 'Send Message'}</button>
            {status && (() => { const [I, c] = S[status.type]; return <p role="status" className={`flex items-start gap-2 text-sm ${c}`}><I size={18} className="mt-0.5 shrink-0" /> {status.msg}</p> })()}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <Socials />
        <a href="#home" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:border-accent/60"><ArrowUp size={15} /> Back to top</a>
      </div>
    </footer>
  )
}
