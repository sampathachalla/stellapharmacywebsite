import { useState } from 'react'
import { Quote, Star } from 'lucide-react'

const LONG_QUOTE_THRESHOLD = 220

export function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.quote.length > LONG_QUOTE_THRESHOLD

  return (
    <article className="review-card" aria-labelledby={`${review.id}-quote`}>
      <div className="review-card__top">
        <div className="review-card__stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }, (_, index) => (
            <Star key={index} size={16} strokeWidth={0} fill="currentColor" aria-hidden="true" />
          ))}
        </div>
        <Quote className="review-card__quote-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
      </div>

      <blockquote
        className={`review-card__quote${isLong && !expanded ? ' review-card__quote--clamped' : ''}`}
        id={`${review.id}-quote`}
      >
        <p>{review.quote}</p>
      </blockquote>

      {isLong ? (
        <button
          type="button"
          className="review-card__toggle"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show less' : 'Read full review'}
        </button>
      ) : null}

      <footer className="review-card__footer">
        <span className="review-card__avatar" aria-hidden="true">
          SP
        </span>
        <div className="review-card__author">
          <span className="review-card__author-name">Stella&apos;s Pharmacy customer</span>
          <span className="review-card__author-meta">5.0 rating</span>
        </div>
      </footer>
    </article>
  )
}