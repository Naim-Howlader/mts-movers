import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Logo from './Logo'
import { useWhatsApp } from '../../hooks/useWhatsApp'

const links = [
  { to: '/', label: 'হোম' },
  { to: '/about', label: 'আমাদের সম্পর্কে' },
  { to: '/services', label: 'আমাদের সেবাসমূহ' },
  { to: '/get-estimate', label: 'শিফটিং কোটেশন' },
  { to: '/moving-activities', label: 'চলমান কার্যক্রম' },
  { to: '/contact', label: 'যোগাযোগ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { openBooking } = useWhatsApp()
  const reduce = useReducedMotion()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-[1100] border-b border-teal/10 bg-white shadow-sm">
      <nav className="container-site flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Logo size="sm" />

        <ul className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-2.5 py-2 text-sm font-semibold transition lg:px-3 ${
                    isActive
                      ? 'bg-teal-light text-teal'
                      : 'text-ink/80 hover:bg-surface hover:text-teal'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openBooking}
            className="hidden rounded-xl bg-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 sm:inline-flex"
          >
            একটি শিফটিং বুক করুন
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface xl:hidden"
            aria-label={open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            className="border-t border-teal/10 bg-white xl:hidden"
          >
            <ul className="container-site flex flex-col gap-1 px-4 py-4 sm:px-6">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-semibold ${
                        isActive
                          ? 'bg-teal-light text-teal'
                          : 'text-ink hover:bg-surface'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={openBooking}
                  className="w-full rounded-xl bg-orange px-4 py-3 text-base font-semibold text-white"
                >
                  একটি শিফটিং বুক করুন
                </button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
