import { Card } from '@astryxdesign/core'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { reviews } from '../data/reviews.js'
import { useReviewRail } from '../hooks/useReviewRail.js'

export function ReviewRail() {
  const { state, railRef, next, prev, togglePlay, pauseHandlers } = useReviewRail()
  const playing = state === 'playing'

  return (
    <PageSection id="reviews" labelledBy="reviews-heading" tone="well">
      <div className="reviews-heading-row">
        <SectionHeading
          as="h2"
          id="reviews-heading"
          title="Neighbors share their experience"
          lead="Customer review graphics supplied by Stella’s Pharmacy."
        />
        <div className="review-controls">
          <Button
            type="button"
            variant="secondary"
            size="compact"
            icon={ChevronLeft}
            onClick={prev}
            aria-label="Previous review"
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="compact"
            icon={playing ? Pause : Play}
            onClick={togglePlay}
            aria-label={playing ? 'Pause reviews' : 'Play reviews'}
          >
            {playing ? 'Pause' : 'Play'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="compact"
            icon={ChevronRight}
            onClick={next}
            aria-label="Next review"
          >
            Next
          </Button>
        </div>
      </div>

      <ul
        ref={railRef}
        className="review-rail"
        tabIndex={0}
        role="region"
        aria-label="Customer reviews"
        {...pauseHandlers}
      >
        {[...reviews]
          .sort((a, b) => a.order - b.order)
          .map((review) => (
            <li key={review.id}>
              <Card variant="default" padding={3} elevation="low" className="review-card">
                <MediaFrame mediaId={review.mediaId} aspectRatio="3 / 1" />
              </Card>
            </li>
          ))}
      </ul>
    </PageSection>
  )
}
