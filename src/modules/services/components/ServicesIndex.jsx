import { useState } from 'react'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { services, servicesIntro } from '../data/services.js'
import { ServiceItem } from './ServiceItem.jsx'

const groupLabels = {
  clinical: 'Clinical support',
  prescription: 'Medication routines',
  convenience: 'Everyday services',
}

export function ServicesIndex() {
  const [selectedGroup, setSelectedGroup] = useState('all')

  const sortedServices = [...services].sort((a, b) => a.order - b.order)
  const visibleServices =
    selectedGroup === 'all'
      ? sortedServices
      : sortedServices.filter((service) => service.group === selectedGroup)

  const groups = Object.entries(
    visibleServices.reduce((result, service) => {
      result[service.group] = [...(result[service.group] ?? []), service]
      return result
    }, {}),
  )

  return (
    <PageSection id="services" labelledBy="services-heading">
      <div className="services-intro">
        <div className="services-intro__copy">
          <SectionHeading as="h2" id="services-heading" title={servicesIntro.title} lead={servicesIntro.lead} />
          <div className="services-filter">
            <SegmentedControl
              value={selectedGroup}
              onChange={setSelectedGroup}
              label="Filter pharmacy services"
              size="md"
            >
              <SegmentedControlItem value="all" label="All services" />
              <SegmentedControlItem value="clinical" label="Clinical support" />
              <SegmentedControlItem value="prescription" label="Medication routines" />
              <SegmentedControlItem value="convenience" label="Everyday services" />
            </SegmentedControl>
          </div>
        </div>
        <MediaFrame mediaId={servicesIntro.mediaId} decorative aspectRatio="16 / 9" />
      </div>

      <div className="service-groups">
        {groups.map(([group, items]) => (
          <section
            key={group}
            aria-labelledby={`service-group-${group}`}
            className={`service-group service-group--${group}`}
          >
            <h3 id={`service-group-${group}`}>{groupLabels[group]}</h3>
            <div className="service-group__grid">
              {items.map((service) => (
                <ServiceItem key={service.id} service={service} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageSection>
  )
}
