import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  centered?: boolean
  className?: string
}

/** Small cyan kicker with a gradient rule, used above every section title. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-cyan uppercase">
      <span
        className="h-px w-8 bg-gradient-to-r from-cyan to-violet"
        aria-hidden="true"
      />
      {children}
    </span>
  )
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  )
}
