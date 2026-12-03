import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { reviews } from '../data/reviews.js'
import { useReviewRail } from '../hooks/useReviewRail.js'
import { ReviewCard } from './ReviewCard.jsx'

export function ReviewRail() {
  const sortedReviews = [...reviews].sort((a, b) => a.order - b.order)
  const { railRef, pauseHandlers, activeIndex, goToIndex } = useReviewRail(sortedReviews.length)

  return (
    <PageSection id="reviews" labelledBy="reviews-heading" className="reviews-section">
      <div className="reviews-header">
        <div className="reviews-header__copy">
          <h2 id="reviews-heading">Neighbors share their experience</h2>
          <p className="reviews-header__lead">
            Five-star feedback from patients who trust Stella&apos;s for prescriptions, delivery, and
            everyday care.
          </p>
        </div>
      </div>

      <div className="review-carousel" {...pauseHandlers}>
        <ul
          ref={railRef}
          className="review-rail"
          tabIndex={0}
          role="region"
          aria-label="Customer reviews"
          aria-live="polite"
        >
          {sortedReviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>

        <div className="review-carousel__dots" role="tablist" aria-label="Choose a review">
          {sortedReviews.map((review, index) => (
            <button
              key={review.id}
              type="button"
              className={`review-carousel__dot${index === activeIndex ? ' review-carousel__dot--active' : ''}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Review ${index + 1} of ${sortedReviews.length}`}
              onClick={() => goToIndex(index)}
            />
          ))}
        </div>
      </div>
    </PageSection>
  )
}
