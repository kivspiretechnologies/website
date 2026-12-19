import { useMemo, useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import PageHero from '../components/sections/PageHero'
import CTABand from '../components/sections/CTABand'
import Reveal from '../components/ui/Reveal'
import { ButtonLink } from '../components/ui/Button'
import { ProjectCard } from '../components/sections/Cards'
import { projectCategories, projects } from '../data/projects'

export default function Projects() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>('All')

  const visible = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <>
      <PageHero
        eyebrow="Projects / portfolio"
        title={
          <>
            Our work, <span className="text-gradient">presented honestly</span>
          </>
        }
        description="We only publish real work with client approval. Until then, the cards below are placeholders showing how each case study will be presented."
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
          <Reveal>
            <div className="mb-10 flex items-start gap-3 rounded-2xl border border-dashed border-violet/40 bg-violet/5 p-5 text-sm text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
              <p>
                Placeholder content. No client names, results or project history are claimed on
                this page. Replace entries in <span className="font-mono">src/data/projects.ts</span>{' '}
                with real case studies.
              </p>
            </div>
          </Reveal>

          <div className="mb-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active === category}
                onClick={() => setActive(category)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active === category
                    ? 'border-cyan/50 bg-cyan/10 text-cyan'
                    : 'border-line bg-white/5 text-muted hover:text-fg'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <Reveal key={project.id} className="h-full" delay={index * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
                <ArrowRight className="h-7 w-7 text-white" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Want your project featured here next?
                </h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                  Book a free consultation and tell us what you want to build. We’ll respond with
                  honest guidance on scope, approach and next steps.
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
