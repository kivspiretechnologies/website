import { ArrowRight } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { TechCard } from '../components/sections/Cards'
import { techGroups } from '../data/technologies'

export default function Technologies() {
  return (
    <>
      <PageHero
        eyebrow="Our technologies"
        title={
          <>
            A modern toolkit for <span className="text-gradient">reliable engineering</span>
          </>
        }
        description="We pick the right technology for each product, balancing performance, maintainability, security, talent availability and total cost of ownership."
      >
        <ButtonLink to="/contact?type=consultation">
          Get a Free Consultation
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </ButtonLink>
      </PageHero>

      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {techGroups.map((group, index) => (
              <Reveal key={group.id} className="h-full" delay={index * 0.05}>
                <TechCard group={group} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                <svg
                  className="h-7 w-7 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v4" />
                  <path d="m16.2 7.8 2.9-2.9" />
                  <path d="M18 12h4" />
                  <path d="m16.2 16.2 2.9 2.9" />
                  <path d="M12 18v4" />
                  <path d="m4.9 19.1 2.9-2.9" />
                  <path d="M2 12h4" />
                  <path d="m4.9 4.9 2.9 2.9" />
                </svg>
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Have a stack in mind — or need advice?
                </h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                  Share your requirements and we’ll recommend a pragmatic technology approach for
                  your product. The final technology stack for every project is agreed with you
                  during discovery based on your requirements.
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
