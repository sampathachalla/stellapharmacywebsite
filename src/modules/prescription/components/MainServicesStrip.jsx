import { Check } from 'lucide-react'
import { prescriptionActions } from '../data/prescriptionActions.js'

const mainServices = prescriptionActions.slice(0, 4)

export function MainServicesStrip() {
  return (
    <section className="main-services-strip" aria-labelledby="main-services-heading">
      <div className="container">
        <h2 className="sr-only" id="main-services-heading">Main pharmacy services</h2>
        <ul className="main-services-strip__list">
          {mainServices.map((service) => (
            <li className="main-services-strip__item" key={service.id}>
              <span className="main-services-strip__icon" aria-hidden="true">
                <Check size={18} strokeWidth={3} />
              </span>
              <span>{service.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
