import { Link } from 'react-router-dom'
import { site } from '../../lib/site'

type LogoProps = {
  className?: string
  markClassName?: string
}

/** The brand mark plus the two-line wordmark used in the header and footer. */
export default function Logo({ className = '', markClassName = 'h-9 w-auto' }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label={`${site.name} — home`}
      className={`flex items-center gap-3 ${className}`}
    >
      <img
        alt=""
        width={1200}
        height={800}
        className={markClassName}
        src={`${import.meta.env.BASE_URL}images/favicon.svg?v=2`}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-[0.08em] text-fg">KIVSPIRE</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-muted uppercase">
          Technologies
        </span>
      </span>
    </Link>
  )
}
