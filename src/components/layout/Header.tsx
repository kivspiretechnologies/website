import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems, site } from '../../lib/site'
import Logo from '../ui/Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/8 text-cyan' : 'text-muted hover:text-fg'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure via-[#4b5cff] to-violet px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(47,107,255,.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-6px_rgba(139,61,255,.75)] sm:inline-flex"
          >
            Contact Us
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/5 text-fg transition hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 px-5 pt-24 pb-10 backdrop-blur-xl xl:hidden">
              <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl border px-4 py-3.5 font-display text-lg font-semibold transition ${
                        isActive
                          ? 'border-cyan/40 bg-cyan/10 text-cyan'
                          : 'border-line bg-white/5 text-fg hover:bg-white/10'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-azure via-[#4b5cff] to-violet px-4 py-3.5 font-display text-lg font-semibold text-white"
                >
                  Contact Us
                </Link>
                <p className="mt-6 font-mono text-xs text-muted">
                  {site.tagline} · {site.phoneDisplay}
                </p>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  )
}
