import { Badge, Card } from '@astryxdesign/core'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'

const groupLabels = {
  clinical: 'Clinical support',
  prescription: 'Medication routines',
  convenience: 'Everyday services',
}

export function ServiceItem({ service }) {
  return (
    <Card
      as="article"
      variant="default"
      padding={4}
      className={`service-item service-item--${service.displayMode}`}
    >
      <MediaFrame
        mediaId={service.mediaId}
        aspectRatio={service.displayMode === 'compact' ? '4 / 3' : '16 / 10'}
      />
      <div className="service-item__body">
        <Badge variant="neutral" label={groupLabels[service.group]} />
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </Card>
  )
}
