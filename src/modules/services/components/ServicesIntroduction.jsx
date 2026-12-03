import { HeartPulse, Pill, Store } from 'lucide-react'
import { motion } from 'motion/react'
import { useAnimationsPaused } from '../../../shared/hooks/useAnimationsPaused.js'

const serviceCategories = [
  {
    id: 'prescription-services',
    href: '#prescriptions',
    icon: Pill,
    title: 'Prescription services',
    message: 'Transfers, refills, delivery, prescription support, and organized multi-dose packaging.',
  },
  {
    id: 'clinical-services',
    href: '#clinical-care',
    icon: HeartPulse,
    title: 'Clinical care',
    message: 'Immunizations, medication reviews, adherence guidance, and synchronization support.',
  },
  {
    id: 'everyday-services',
    href: '#everyday-services',
    icon: Store,
    title: 'Everyday services',
    message: 'NYS DMV vision testing, passport photos, and support for eligible OTC cards.',
  },
]

function motionReveal(paused, delay = 0) {
  if (paused) return {}
  return {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-6%' },
    transition: { duration: 0.45, delay, ease: 'easeOut' },
  }
}

export function ServicesIntroduction() {
  const { paused } = useAnimationsPaused()

  return (
    <header className="services-introduction">
      <div className="services-introduction__hero">
        <motion.div className="services-introduction__lead" {...motionReveal(paused)}>
          <p className="section-side-label services-introduction__side-label">Stella&apos;s Pharmacy</p>
          <h2 id="services-showcase-heading" className="services-introduction__title">
            Delivering comprehensive professional services
          </h2>
          <p className="services-introduction__summary">
            Dependable prescriptions, clinical guidance, and everyday support tailored to our
            neighborhood.
          </p>
          <ul className="services-introduction__pillars" aria-label="Core service promises">
            <li>Free local delivery</li>
            <li>Most insurance accepted</li>
            <li>Eligible OTC cards</li>
          </ul>
        </motion.div>

        <ul className="services-introduction__highlights">
          {serviceCategories.map(({ id, href, icon: Icon, title, message }, index) => (
            <motion.li key={id} {...motionReveal(paused, 0.06 + index * 0.07)}>
              <a className="services-introduction__highlight" href={href}>
                <div className="services-introduction__highlight-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div className="services-introduction__highlight-body">
                  <div className="services-introduction__highlight-header">
                    <h3>{title}</h3>
                    <span className="services-introduction__highlight-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p>{message}</p>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </header>
  )
}
