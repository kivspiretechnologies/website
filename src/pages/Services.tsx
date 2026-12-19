import { ArrowRight, Check, Compass } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Everything you need to{' '}
            <span className="text-gradient">build and run great software</span>
          </>
        }
        description="Nine integrated service lines that cover consulting, strategy, design, engineering, quality assurance, deployment and ongoing support."
      >
        <ButtonLink to="/contact?type=quote">
          Request a Quote
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </ButtonLink>
        <ButtonLink to="/contact?type=consultation" variant="ghost">
          Get a Free Consultation
        </ButtonLink>
      </PageHero>

      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap gap-2.5">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-line bg-white/5 px-4 py-2 text-sm text-muted transition hover:border-cyan/40 hover:text-cyan"
              >
                {service.title}
              </a>
            ))}
          </div>

          <div className="space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.id}>
                  <article id={service.id} className="card scroll-mt-28 p-8 sm:p-10">
                    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                      <div>
                        <div className="flex items-center gap-4">
                          <span className="icon-tile">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs tracking-[0.18em] text-muted">
                            {String(index + 1).padStart(2, '0')} / 09
                          </span>
                        </div>
                        <h2 className="mt-6 font-display text-2xl font-semibold sm:text-3xl">
                          {service.title}
                        </h2>
                        <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">
                          {service.summary}
                        </p>
                        <div className="mt-7">
                          <ButtonLink to="/contact?type=project" variant="outline">
                            Discuss Your Project
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </ButtonLink>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-line bg-ink/40 p-6">
                        <p className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
                          What’s included
                        </p>
                        <ul className="mt-5 space-y-3">
                          {service.includes.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm text-fg/85">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-12">
            <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                <Compass className="h-7 w-7 text-white" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Not sure which service you need?
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Describe your goal and we’ll recommend the right approach, team and engagement
                  model — no obligation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  )
}
