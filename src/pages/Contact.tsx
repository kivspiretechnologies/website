import {
  Clock,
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
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/sections/PageHero'
import ContactForm from '../components/forms/ContactForm'
import Reveal from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { site, socials, whatsappLink } from '../lib/site'

const socialIcons: Record<string, typeof Linkedin> = {
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  github: Github,
}

const typeToEnquiry: Record<string, string> = {
  general: 'General Enquiry',
  quote: 'Request a Quote',
  project: 'Discuss Your Project',
  consultation: 'Free Consultation',
}

export default function Contact() {
  const [params] = useSearchParams()
  const defaultType = typeToEnquiry[params.get('type') ?? ''] ?? ''

  const details = [
    { label: 'Email', value: site.email, icon: Mail, href: `mailto:${site.email}` },
    { label: 'Phone', value: site.phoneDisplay, icon: Phone, href: site.phoneHref },
    {
      label: 'WhatsApp',
      value: site.phoneDisplay,
      icon: MessageCircle,
      href: whatsappLink(),
      external: true,
    },
    { label: 'Website', value: 'kivspiretechnologies.com', icon: Globe, href: site.url, external: true },
    { label: 'Office', value: site.office, icon: MapPin },
    { label: 'Response time', value: 'Within 1 business day', icon: Clock },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let’s build something <span className="text-gradient">remarkable together</span>
          </>
        }
        description="Tell us about your idea, challenge or project. We’ll respond with clear next steps — no pressure, no jargon."
      />

      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal>
              <ContactForm defaultType={defaultType} />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-6">
                <div className="card overflow-hidden">
                  {details.map((detail, index) => {
                    const Icon = detail.icon
                    const content = (
                      <>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-white/5 text-cyan">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                            {detail.label}
                          </span>
                          <span className="mt-1 block text-sm break-words text-fg">{detail.value}</span>
                        </span>
                      </>
                    )

                    const rowClass =
                      'flex items-start gap-4 px-5 py-3.5 text-left transition hover:bg-white/[0.03]'

                    return (
                      <div key={detail.label} className={index > 0 ? 'border-t border-line' : ''}>
                        {detail.href ? (
                          <a
                            href={detail.href}
                            target={detail.external ? '_blank' : undefined}
                            rel={detail.external ? 'noopener noreferrer' : undefined}
                            className={rowClass}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className={rowClass}>{content}</div>
                        )}
                      </div>
                    )
                  })}

                  <div className="border-t border-line p-5">
                    <ButtonLink
                      to={whatsappLink()}
                      external
                      size="lg"
                      className="w-full"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </ButtonLink>
                  </div>
                </div>

                <div className="card p-5">
                  <h3 className="font-display text-sm font-semibold tracking-wider text-fg uppercase">
                    Follow KIVSPIRE
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2.5">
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

                <div className="space-y-3">
                  <ButtonLink to="/contact?type=quote" size="lg" className="w-full">
                    Request a Quote
                  </ButtonLink>
                  <ButtonLink to="/contact?type=project" size="lg" variant="quiet" className="w-full">
                    Discuss Your Project
                  </ButtonLink>
                  <ButtonLink
                    to="/contact?type=consultation"
                    size="lg"
                    variant="outline"
                    className="w-full"
                  >
                    Get a Free Consultation
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
