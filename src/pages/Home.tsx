import { ArrowRight, CodeXml, Rocket, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroVisual from '../components/sections/HeroVisual'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Section'
import { ButtonLink } from '../components/ui/Button'
import { FeatureCard, ProcessCard, ProjectCard, ServiceCard, TechCard } from '../components/sections/Cards'
import { services } from '../data/services'
import { businessStages, domains } from '../data/industries'
import { featuredTechGroups } from '../data/technologies'
import { projects } from '../data/projects'
import { whyKivspire } from '../data/why'
import { processSteps } from '../data/process'

const marqueeItems = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Azure',
  'Docker',
  'Flutter',
  'Kotlin',
  'Swift',
  'OpenAI',
  'Playwright',
  'Figma',
  'Kubernetes',
]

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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24" aria-labelledby="hero-title">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-azure/25 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-40 right-0 h-[380px] w-[380px] rounded-full bg-violet/20 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/5 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              <span
                className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(39,211,255,.8)]"
                aria-hidden="true"
              />
              Innovate • Build • Grow
            </span>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]"
            >
              Transforming Ideas Into{' '}
              <span className="text-gradient">Powerful Digital Solutions.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              KIVSPIRE Technologies helps startups, growing businesses and large organizations
              turn ideas into scalable, reliable and cost-effective digital products — through
              modern technology, intelligent automation and customized software.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/contact?type=general" size="lg">
                Get Started
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink to="/services" size="lg" variant="ghost">
                Explore Our Services
              </ButtonLink>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              {['Web & Mobile', 'AI & Automation', 'Cloud & QA', 'Enterprise Software'].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-cyan" aria-hidden="true" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative border-y border-line bg-surface/40 py-5" aria-label="Technologies we work with">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-12 font-mono text-sm tracking-[0.2em] whitespace-nowrap text-muted uppercase">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-12">
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-12">
                    {item}
                    <span className="text-cyan/60" aria-hidden="true">
                      ✦
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Who we are */}
      <section className="relative py-20 sm:py-28" aria-labelledby="who-we-are">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <Eyebrow>Who we are</Eyebrow>
              <h2
                id="who-we-are"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                We don’t just build software.{' '}
                <span className="text-gradient">We build technology solutions.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                We help businesses innovate, operate smarter and grow faster — with technology that
                is scalable, reliable and built around real business goals.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                Founded by Sai Krishna Kraleti, KIVSPIRE Technologies brings together experienced
                developers who design, build and support web applications, mobile apps, AI-powered
                systems and cloud platforms for clients in India and around the world.
              </p>
              <div className="mt-8">
                <ButtonLink to="/about" variant="outline">
                  About KIVSPIRE
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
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

      {/* Services */}
      <section className="relative bg-surface/30 py-20 sm:py-28" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-3xl">
              <Eyebrow>What we do</Eyebrow>
              <h2
                id="services-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                Full-spectrum <span className="text-gradient">technology services</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Nine focused service lines covering the complete digital product lifecycle — from
                first idea to long-term support.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ButtonLink to="/services" variant="ghost">
                View all services
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="relative py-20 sm:py-28" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Why choose KIVSPIRE</Eyebrow>
              <h2
                id="why-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                A partner built for <span className="text-gradient">lasting results</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Experienced developers, transparent collaboration and an engineering-first culture —
                focused on outcomes that matter to your business.
              </p>
              <div className="mt-8">
                <ButtonLink to="/contact?type=project">
                  Discuss Your Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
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
        </div>
      </section>

      {/* Industries */}
      <section className="relative bg-surface/30 py-20 sm:py-28" aria-labelledby="industries-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Industries we serve</Eyebrow>
            <h2
              id="industries-heading"
              className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              Technology for <span className="text-gradient">every stage of business</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              From first-time founders to established industrial enterprises, in India and
              internationally.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessStages.map((stage, index) => (
              <Reveal key={stage.id} className="h-full" delay={index * 0.06}>
                <div className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-cyan/40">
                  <span className="icon-tile">
                    <stage.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{stage.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{stage.summary}</p>
                  <Link
                    to="/industries"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan"
                  >
                    Explore
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-center font-mono text-xs tracking-[0.22em] text-muted uppercase">
              Domains we build for
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-line bg-white/5 px-4 py-2 text-sm text-muted"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="relative py-20 sm:py-28" aria-labelledby="tech-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-3xl">
              <Eyebrow>Technology expertise</Eyebrow>
              <h2
                id="tech-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                Modern stack, <span className="text-gradient">chosen for the job</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                We select proven, future-ready tools per project — never technology for
                technology’s sake.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ButtonLink to="/technologies" variant="ghost">
                Our technologies
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredTechGroups.map((group, index) => (
              <Reveal key={group.id} className="h-full" delay={index * 0.05}>
                <TechCard group={group} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="relative bg-surface/30 py-20 sm:py-28" aria-labelledby="projects-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-3xl">
              <Eyebrow>Featured projects</Eyebrow>
              <h2
                id="projects-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
              >
                Case studies <span className="text-gradient">coming soon</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                The cards below are clearly marked placeholders. Real, client-approved project
                stories will replace them as they are published.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ButtonLink to="/projects" variant="ghost">
                View portfolio
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.id} className="h-full" delay={index * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-20 sm:py-28" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Development process</Eyebrow>
            <h2
              id="process-heading"
              className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              From idea to <span className="text-gradient">launch and beyond</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              A transparent, iterative workflow that keeps you informed and in control at every
              stage.
            </p>
          </Reveal>

          <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.title} step={step} index={index} />
            ))}
          </ol>
        </div>
      </section>

      <CTABand />
    </>
  )
}
