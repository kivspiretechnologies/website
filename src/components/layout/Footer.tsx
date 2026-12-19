import { Link } from 'react-router-dom'
import {
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
  Youtube,
  type LucideIcon,
} from 'lucide-react'
import { navItems, site, socials, whatsappLink } from '../../lib/site'
import { services } from '../../data/services'
import Logo from '../ui/Logo'

const socialIcons: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  github: Github,
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/30">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.8fr_0.9fr_1.05fr]">
          <div>
            <Logo markClassName="h-12 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {site.name} is an IT services and software development company delivering web,
              mobile, AI, cloud, QA and enterprise solutions for startups, SMBs and large
              organizations in India and worldwide.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socials.map((social) => {
                const Icon = socialIcons[social.id]
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/5 text-muted transition hover:-translate-y-0.5 hover:border-cyan/40 hover:text-cyan"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-fg uppercase">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-muted transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-muted transition-colors hover:text-cyan"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-fg uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-muted transition-colors hover:text-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-fg uppercase">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="transition hover:text-cyan">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={site.phoneHref} className="transition hover:text-cyan">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cyan"
                >
                  WhatsApp {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cyan"
                >
                  kivspiretechnologies.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>Office address: {site.office}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact?type=quote"
                className="rounded-full bg-gradient-to-r from-azure via-[#4b5cff] to-violet px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(47,107,255,.8)] transition hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>
              <Link
                to="/contact?type=project"
                className="rounded-full bg-white/8 px-5 py-2.5 text-sm font-semibold text-fg transition hover:bg-white/12"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved. Founded by{' '}
            {site.founder}.
          </p>
          <p>Serving clients in India and internationally.</p>
        </div>
      </div>
    </footer>
  )
}
