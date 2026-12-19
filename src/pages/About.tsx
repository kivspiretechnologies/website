import { ArrowRight, CodeXml, Quote, Rocket, Sparkles, Target, Telescope, User } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Section'
import { ButtonLink } from '../components/ui/Button'
import { FeatureCard, ValueCard } from '../components/sections/Cards'
import { coreValues } from '../data/values'
import { whyKivspire } from '../data/why'
import { site } from '../lib/site'

const approach = [
  {
    title: 'Innovate',
    description: 'Turn ideas into clear, modern technology strategies.',
    icon: Sparkles,
  },
  {
    title: 'Build',
    description: 'Engineer reliable, scalable software with experienced developers.',
    icon: CodeXml,
  },
  {
    title: 'Grow',
    description: 'Support and evolve your products as your business scales.',
    icon: Rocket,
  },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Technology with <span className="text-gradient">purpose, built to last</span>
          </>
        }
        description="KIVSPIRE Technologies is an IT services and software development company helping businesses innovate, operate smarter and grow faster."
      >
        <ButtonLink to="/contact?type=consultation">
          Get a Free Consultation
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </ButtonLink>
        <ButtonLink to="/services" variant="ghost">
          Explore Our Services
        </ButtonLink>
      </PageHero>

      {/* Quote */}
      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <blockquote className="card relative overflow-hidden p-8 sm:p-14">
              <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -top-16 left-0 h-56 w-56 rounded-full bg-azure/20 blur-[100px]"
                aria-hidden="true"
              />
              <div className="relative">
                <Quote className="h-9 w-9 text-cyan/40" aria-hidden="true" />
                <p className="mt-6 max-w-4xl font-display text-2xl leading-snug font-medium sm:text-3xl lg:text-4xl">
                  “{site.positioning}”
                </p>
                <footer className="mt-6 font-mono text-xs tracking-[0.2em] text-muted uppercase">
                  KIVSPIRE Technologies — our positioning
                </footer>
              </div>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="card h-full p-8 sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                  <Target className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-semibold">Our Mission</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{site.mission}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card h-full p-8 sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                  <Telescope className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-semibold">Our Vision</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{site.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="relative bg-surface/30 py-20 sm:py-28" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>Our approach</Eyebrow>
              <h2
                id="approach-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
              >
                Innovate. Build. <span className="text-gradient">Grow.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Our tagline is also our working method. We help you shape the right idea, engineer
                it properly with experienced developers, and keep it growing with ongoing support
                and improvement.
              </p>
            </Reveal>

            <div className="space-y-4">
              {approach.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="card flex items-center gap-5 p-5">
                    <span className="icon-tile">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="relative py-20 sm:py-28" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Core values</Eyebrow>
            <h2
              id="values-heading"
              className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              What guides <span className="text-gradient">every engagement</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, index) => (
              <Reveal key={value.title} className="h-full" delay={index * 0.04}>
                <ValueCard
                  title={value.title}
                  description={value.description}
                  icon={value.icon}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="relative pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="card p-8 text-center sm:p-10">
                <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border border-cyan/30 bg-gradient-to-br from-azure/30 to-violet/30">
                  <User className="h-12 w-12 text-cyan" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{site.founder}</h3>
                <p className="mt-2 font-mono text-xs tracking-[0.2em] text-cyan uppercase">
                  Founder, KIVSPIRE Technologies
                </p>
                <p className="mt-6 text-xs text-muted">[Founder photo — placeholder]</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Founder-led, <span className="text-gradient">engineering-first</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                KIVSPIRE Technologies was founded by {site.founder} with a clear goal: to give
                businesses of every size access to dependable, well-engineered software and honest
                technology guidance.
              </p>
              <p className="mt-6 rounded-2xl border border-line bg-ink/40 p-6 text-sm leading-relaxed text-muted">
                [Placeholder — founder biography, professional background and quote to be provided
                by the company.]
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why KIVSPIRE */}
      <section className="relative bg-surface/30 py-20 sm:py-28" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Why KIVSPIRE</Eyebrow>
            <h2
              id="why-heading"
              className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              What you can <span className="text-gradient">expect from us</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyKivspire.map((item, index) => (
              <FeatureCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
