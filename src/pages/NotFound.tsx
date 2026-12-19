import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-32 pb-20">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[520px] -translate-x-1/2 rounded-full bg-azure/25 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="font-mono text-xs tracking-[0.22em] text-cyan uppercase">Error 404</span>
        <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          This page <span className="text-gradient">doesn’t exist</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          The link you followed may be broken, or the page may have moved. Let’s get you back to
          something useful.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" size="lg">
            Back to home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink to="/services" size="lg" variant="ghost">
            Explore our services
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
