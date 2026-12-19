import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'quiet'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed'

const variants: Record<ButtonVariant, string> = {
  primary:
    'text-white bg-gradient-to-r from-azure via-[#4b5cff] to-violet shadow-[0_8px_30px_-8px_rgba(47,107,255,.7)] hover:shadow-[0_10px_40px_-6px_rgba(139,61,255,.75)] hover:-translate-y-0.5',
  ghost:
    'text-fg bg-white/5 border border-line hover:bg-white/10 hover:border-cyan/50',
  outline: 'text-cyan border border-cyan/40 hover:bg-cyan/10 hover:border-cyan',
  quiet: 'text-fg bg-white/8 border border-white/10 hover:bg-white/12 hover:border-white/20',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-[15px]',
}

type CommonProps = {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

type LinkButtonProps = CommonProps & { to: string; external?: boolean }

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined }

export function ButtonLink({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  external,
  ...rest
}: LinkButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  )
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: NativeButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}

export default ButtonLink
