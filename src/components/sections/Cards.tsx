import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import type { Project } from '../../data/projects'
import type { Service } from '../../data/services'
import type { TechGroup } from '../../data/technologies'
import Reveal from '../ui/Reveal'

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon
  return (
    <Reveal className="h-full" delay={index * 0.05}>
      <Link
        to={`/services#${service.id}`}
        className="card group flex h-full flex-col p-6 hover:-translate-y-1 hover:border-cyan/40"
      >
        <div className="flex items-start justify-between">
          <span className="icon-tile">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs text-muted/70">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="mt-6 font-display text-lg leading-snug font-semibold">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
          Learn more
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </Link>
    </Reveal>
  )
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  index,
}: {
  title: string
  description: string
  icon: LucideIcon
  index: number
}) {
  return (
    <Reveal className="h-full" delay={index * 0.05}>
      <div className="card h-full p-6">
        <span className="icon-tile">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </Reveal>
  )
}

export function ValueCard({
  title,
  description,
  icon: Icon,
}: {
  title: string
  description: string
  icon: LucideIcon
}) {
  return (
    <div className="card h-full p-8 text-center transition-colors hover:border-cyan/40 sm:p-10">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-azure to-violet">
        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-2xl font-semibold">{title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
    </div>
  )
}

export function TechCard({ group }: { group: TechGroup }) {
  return (
    <div className="card h-full p-6">
      <h3 className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">{group.label}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-line bg-white/5 px-3 py-1.5 text-sm"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden" aria-hidden="true" style={{ background: project.gradient }}>
        <div className="bg-grid absolute inset-0 opacity-80" />
        <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-white/15 bg-ink/70 p-3 transition-transform duration-500 group-hover:-translate-y-2">
          <div className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-2.5 w-2/3 rounded bg-white/15" />
            <div className="h-2.5 w-1/2 rounded bg-white/10" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              {project.blocks.map((block, i) => (
                <div key={i} className="h-12 rounded-md" style={{ background: block }} />
              ))}
            </div>
          </div>
        </div>
        <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-ink/70 px-3 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur">
          {project.category}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-violet/80 px-3 py-1 text-[10px] font-semibold tracking-wider uppercase">
          Placeholder
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg leading-snug font-semibold">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white/5 px-3 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function ProcessCard({
  step,
  index,
}: {
  step: { title: string; description: string; icon: LucideIcon }
  index: number
}) {
  const Icon = step.icon
  return (
    <Reveal className="h-full" delay={index * 0.05}>
      <li className="card relative h-full list-none p-6">
        <span
          className="absolute top-5 right-6 font-display text-5xl font-bold text-white/[0.06]"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="icon-tile">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-lg font-semibold">{step.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
      </li>
    </Reveal>
  )
}

export function IncludeList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-fg/85">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
