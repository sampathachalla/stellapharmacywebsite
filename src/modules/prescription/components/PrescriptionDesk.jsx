import { Badge } from '@astryxdesign/core'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { packagingFeature, prescriptionActions } from '../data/prescriptionActions.js'
import { PrescriptionAction } from './PrescriptionAction.jsx'

export function PrescriptionDesk({ callHref }) {
  const PackagingIcon = packagingFeature.icon
  return (
    <PageSection id="prescriptions" labelledBy="prescriptions-heading" tone="well">
      <SectionHeading
        as="h2"
        id="prescriptions-heading"
        title="Your prescription desk"
        lead="Start with the task you need, then connect directly with the pharmacy."
      />
      <div className="prescription-grid">
        {prescriptionActions.map((action) => (
          <PrescriptionAction key={action.id} action={action} callHref={callHref} />
        ))}
      </div>
      <article className="packaging-feature">
        <MediaFrame mediaId={packagingFeature.mediaId} aspectRatio="4 / 3" />
        <div className="packaging-feature__body">
          <span className="packaging-feature__badge">
            <Badge
              variant="green"
              icon={<PackagingIcon aria-hidden="true" size={14} />}
              label="Medication packaging"
            />
          </span>
          <h3>{packagingFeature.title}</h3>
          <p>{packagingFeature.description}</p>
        </div>
      </article>
    </PageSection>
  )
}
