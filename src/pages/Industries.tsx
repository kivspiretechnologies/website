import { ArrowRight, Check, Globe2 } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Section'
import { ButtonLink } from '../components/ui/Button'
import { businessStages, domains } from '../data/industries'

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title={
          <>
            Solutions shaped around <span className="text-gradient">your business stage</span>
          </>
        }
        description="Whether you’re validating an idea, scaling operations or modernizing a large enterprise, we tailor our team, process and technology to fit."
      >
        <ButtonLink to="/contact?type=project">
          Discuss Your Project
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </ButtonLink>
      </PageHero>

      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {businessStages.map((stage, index) => {
              const Icon = stage.icon
              return (
                <Reveal key={stage.id} className="h-full" delay={index * 0.06}>
                  <div className="card h-full p-8">
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 font-display text-2xl font-semibold">{stage.title}</h2>
                    <p className="mt-3 leading-relaxed text-muted">{stage.summary}</p>
                    <ul className="mt-6 space-y-3 border-t border-line pt-6">
                      {stage.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-fg/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-16">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow>Domains we build for</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Our engineering approach adapts <span className="text-gradient">across sectors</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                These are areas where we design and deliver software solutions.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {domains.map((domain, index) => (
                <Reveal key={domain} delay={index * 0.03}>
                  <div className="card px-5 py-4 text-center text-sm font-medium transition-colors hover:border-cyan/40">
                    {domain}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-16">
            <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                <Globe2 className="h-7 w-7 text-white" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Serving India and the world
                </h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                  We collaborate with clients across India and internationally, using clear
                  communication, documented processes and flexible time-zone overlap to keep projects
                  moving smoothly.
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
