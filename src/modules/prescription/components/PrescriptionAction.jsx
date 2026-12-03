import { Card } from '@astryxdesign/core'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'

export function PrescriptionAction({ action, callHref }) {
  const href = action.actionHref || callHref
  const Icon = action.icon
  const hasHref = Boolean(href && href !== 'PENDING_APPROVAL')

  return (
    <Card
      as="article"
      variant={action.featured ? 'default' : 'muted'}
      padding={5}
      elevation={action.featured ? 'low' : 'none'}
      className={`prescription-action ${action.featured ? 'prescription-action--featured' : ''}`}
    >
      <MediaFrame mediaId={action.mediaId} aspectRatio={action.featured ? '16 / 10' : '4 / 3'} />
      <div className="prescription-action__copy">
        <span className="prescription-action__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.85} />
        </span>
        <h3>{action.title}</h3>
        <p>{action.description}</p>
        {hasHref ? (
          <Button
            href={href}
            variant={action.featured ? 'secondary' : 'text'}
            size="compact"
            endContent={<ArrowRight aria-hidden="true" size={16} />}
          >
            {action.actionLabel}
          </Button>
        ) : null}
      </div>
    </Card>
  )
}
