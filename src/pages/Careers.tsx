import { ArrowRight, Briefcase, Send } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import CareerForm from '../components/forms/CareerForm'
import Reveal from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Section'
import { culturePoints, hiringAreas } from '../data/careers'
import { site } from '../lib/site'

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Build the future <span className="text-gradient">with us</span>
          </>
        }
        description="We’re always interested in talented developers, designers, testers and technologists who care about craft and want to grow with a young, ambitious technology company."
      />

      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {culturePoints.map((point, index) => (
              <Reveal key={point.title} className="h-full" delay={index * 0.06}>
                <div className="card h-full p-6">
                  <span className="icon-tile">
                    <point.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-semibold">{point.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{point.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <Eyebrow>Open positions</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Areas we <span className="text-gradient">hire for</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Specific openings will be listed here when published.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-white/5 p-5 text-sm text-muted">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <p>
                  [Placeholder — no roles published yet.] Send a general application and we’ll
                  contact you when a matching opportunity opens. You can also email{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-cyan underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {hiringAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-line bg-white/5 px-4 py-2 text-sm text-muted"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-cyan uppercase">
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Career application form
                </div>
                <CareerForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
