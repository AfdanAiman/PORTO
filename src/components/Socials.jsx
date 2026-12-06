import { Github, Linkedin, Instagram, Mail } from 'lucide-react'
import { site } from '../data/site'

export default function Socials({ className = '' }) {
  const items = [
    { href: site.socials.github, Icon: Github, label: 'GitHub' },
    { href: site.socials.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: site.socials.instagram, Icon: Instagram, label: 'Instagram' },
    { href: site.email && `mailto:${site.email}`, Icon: Mail, label: 'Email' },
  ].filter((i) => i.href)
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map(({ href, Icon, label }) => (
        <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label}
          className="glass grid h-11 w-11 place-items-center rounded-full text-zinc-300 transition hover:-translate-y-1 hover:border-accent/60 hover:text-white">
          <Icon size={18} />
        </a>
      ))}
    </div>
  )
}
