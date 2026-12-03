import { Badge, Card } from '@astryxdesign/core'
import { ArrowRight, Clock, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { businessInfo } from '../../contact/data/businessInfo.js'
import { getTodayStatus } from '../../contact/lib/hours.js'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { useAnimationsPaused } from '../../../shared/hooks/useAnimationsPaused.js'

export function Hero({ content, callHref }) {
  const { paused } = useAnimationsPaused()
  const today = getTodayStatus(businessInfo.hours)
  const hasPhone = Boolean(callHref && callHref !== 'PENDING_APPROVAL')

  const copyReveal = paused
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
      }

  const mediaReveal = paused
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
      }

  return (
    <div className="hero-grid">
      <motion.div className="hero-copy" {...copyReveal}>
        <SectionHeading as="h1" id="home-heading" title={content.headline} lead={content.supportingText} />

        <div className="hero-actions">
          <Button href={content.primaryAction.href} endContent={<ArrowRight aria-hidden="true" size={18} />}>
            {content.primaryAction.label}
          </Button>
          {hasPhone ? (
            <Button href={callHref} variant="secondary" icon={Phone}>
              {content.secondaryAction.label}
            </Button>
          ) : (
            <Button href="#contact-hours" variant="secondary" icon={Clock}>
              View pharmacy hours
            </Button>
          )}
        </div>

        <div className="hero-status">
          <Badge
            variant={today.isOpen ? 'green' : 'neutral'}
            icon={<Clock aria-hidden="true" size={14} />}
            label={today.label}
          />
        </div>
      </motion.div>

      <motion.div className="hero-media" {...mediaReveal}>
        <MediaFrame mediaId={content.videoMediaId} priority pausable aspectRatio="16 / 10" />
        <Card className="hero-label" padding={2} elevation="low">
          <MediaFrame mediaId={content.overlayMediaId} priority decorative aspectRatio="4 / 3" />
        </Card>
      </motion.div>
    </div>
  )
}
