import type { ReactNode } from 'react'
import Reveal from '../ui/Reveal'
import { Eyebrow } from '../ui/Section'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}

/** Shared hero band used at the top of every inner page. */
export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-azure/25 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 right-0 h-[380px] w-[380px] rounded-full bg-violet/20 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-4xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
          ) : null}
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  )
}
