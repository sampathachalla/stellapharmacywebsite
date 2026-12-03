import { useEffect, useRef, useState } from 'react'
import { Menu, Pause, Play, Plus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useAnimationsPaused } from '../../hooks/useAnimationsPaused.js'
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js'

export function Header({ navItems, activeId, brandName }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const reducedMotion = useReducedMotionPreference()
  const { paused, togglePaused } = useAnimationsPaused()

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__brand" href="#home" aria-label={`${brandName} home`}>
          <span className="site-header__mark" aria-hidden="true">
            <Plus size={24} strokeWidth={2.5} />
          </span>
          <span>{brandName}</span>
        </a>

        <nav className="site-header__desktop-nav" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`site-header__nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {isActive && !reducedMotion ? (
                  <motion.span
                    layoutId="header-active-pill"
                    className="site-header__nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : isActive ? (
                  <span className="site-header__nav-pill" />
                ) : null}
                <span className="site-header__nav-label">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="site-header__actions">
          <button
            ref={triggerRef}
            type="button"
            className="icon-button site-header__menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close navigation' : 'Open navigation'}</span>
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            className="site-header__mobile-nav"
            aria-label="Mobile"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            <div className="container">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="mobile-pause"
                onClick={togglePaused}
                aria-pressed={paused}
              >
                {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
                <span>{paused ? 'Play animations' : 'Pause animations'}</span>
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
