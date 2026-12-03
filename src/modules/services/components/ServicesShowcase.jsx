import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { packagingFeature, prescriptionActions } from '../../prescription/index.js'
import { services } from '../data/services.js'
import { serviceDetails } from '../data/serviceDetails.js'
import { ServiceDetailsDrawer } from './ServiceDetailsDrawer.jsx'
import { ServicesIntroduction } from './ServicesIntroduction.jsx'

function ServiceShowcaseCard({ service, onOpen }) {
  const isMedSync = service.mediaId === 'svc-med-sync'

  return (
    <article className="service-showcase-card">
      <button
        type="button"
        className="service-showcase-card__trigger"
        onClick={() => onOpen(service)}
        aria-label={`Learn more about ${service.title}`}
        aria-haspopup="dialog"
      />
      <MediaFrame
        mediaId={service.mediaId}
        aspectRatio="16 / 10"
        className={isMedSync ? 'service-showcase-card__media--top-crop' : ''}
      />
      <div className="service-showcase-card__body">
        <h4>{service.title}</h4>
        <p>{service.description}</p>
        {service.href ? (
          <div className="service-showcase-card__action">
            <Button href={service.href} variant="text" size="compact">
              <span className="inline-flex items-center gap-1.5">
                {service.actionLabel}
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </span>
            </Button>
          </div>
        ) : null}
      </div>
    </article>
  )
}

function ServiceCategory({ id, heading, tone = 'paper', services: categoryServices, layout, startIndex, onOpen }) {
  return (
    <section
      id={id}
      className={`services-showcase__group services-showcase__group--${tone}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container">
        <div className="services-showcase__group-heading">
          <h3 id={`${id}-heading`}>{heading}</h3>
        </div>
        <div className={`services-showcase__grid services-showcase__grid--${layout}`}>
          {categoryServices.map((service, index) => (
            <ServiceShowcaseCard
              key={service.id}
              service={service}
              onOpen={() => onOpen({ service, side: (startIndex + index) % 2 === 0 ? 'left' : 'right' })}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesShowcase({ callHref }) {
  const [drawerSelection, setDrawerSelection] = useState(null)
  const phoneHref = callHref && callHref !== 'PENDING_APPROVAL' ? callHref : null
  const prescriptionServices = [
    ...prescriptionActions.map((service) => ({
      ...service,
      href: service.actionHref || phoneHref,
      details: serviceDetails[service.id],
    })),
    { ...packagingFeature, details: serviceDetails[packagingFeature.id] },
  ]
  const clinicalServices = services
    .filter((service) => service.group !== 'convenience')
    .map((service) => ({ ...service, details: serviceDetails[service.id] }))
  const everydayServices = services
    .filter((service) => service.group === 'convenience')
    .map((service) => ({ ...service, href: phoneHref, actionLabel: 'Call to confirm', details: serviceDetails[service.id] }))

  return (
    <section id="services" className="services-showcase" aria-labelledby="services-showcase-heading">
      <ServicesIntroduction />
      <ServiceCategory
        id="prescriptions"
        heading="Practical support for every step of your prescription routine"
        tone="paper"
        services={prescriptionServices}
        layout="five"
        startIndex={0}
        onOpen={setDrawerSelection}
      />
      <ServiceCategory
        id="clinical-care"
        heading="Professional guidance beyond the prescription counter"
        tone="well"
        services={clinicalServices}
        layout="four"
        startIndex={5}
        onOpen={setDrawerSelection}
      />
      <ServiceCategory
        id="everyday-services"
        heading="Helpful reasons to make Stella’s your local stop"
        tone="paper"
        services={everydayServices}
        layout="three"
        startIndex={9}
        onOpen={setDrawerSelection}
      />
      <ServiceDetailsDrawer
        service={drawerSelection?.service}
        side={drawerSelection?.side}
        onClose={() => setDrawerSelection(null)}
      />
    </section>
  )
}
