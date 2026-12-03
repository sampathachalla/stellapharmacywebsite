import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useAnimationsPaused } from '../../../shared/hooks/useAnimationsPaused.js'

export function useReviewRail(reviewCount = 0) {
  const railRef = useRef(null)
  const inView = useInView(railRef, { amount: 0.35 })
  const { paused: environmentPaused } = useAnimationsPaused()
  const [hoverPaused, setHoverPaused] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const autoPlaying = !environmentPaused && !hoverPaused && !focusPaused

  const scrollStep = useCallback(() => {
    const rail = railRef.current
    if (!rail) return 0
    const firstCard = rail.querySelector(':scope > li')
    if (!firstCard) return rail.clientWidth
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || getComputedStyle(rail).gap || '0')
    return firstCard.offsetWidth + gap
  }, [])

  const syncActiveIndex = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const step = scrollStep()
    if (!step) return
    const maxIndex = Math.max(reviewCount - 1, 0)
    const index = Math.round(rail.scrollLeft / step)
    setActiveIndex(Math.min(Math.max(index, 0), maxIndex))
  }, [reviewCount, scrollStep])

  const move = useCallback(
    (direction) => {
      const rail = railRef.current
      if (!rail) return

      const behavior = environmentPaused ? 'auto' : 'smooth'
      const maxScroll = rail.scrollWidth - rail.clientWidth
      const atStart = rail.scrollLeft <= 4
      const atEnd = rail.scrollLeft >= maxScroll - 4

      if (direction > 0 && atEnd) {
        rail.scrollTo({ left: 0, behavior })
        return
      }

      if (direction < 0 && atStart) {
        rail.scrollTo({ left: maxScroll, behavior })
        return
      }

      rail.scrollBy({ left: direction * scrollStep(), behavior })
    },
    [environmentPaused, scrollStep],
  )

  const goToIndex = useCallback(
    (index) => {
      const rail = railRef.current
      if (!rail) return
      const step = scrollStep()
      if (!step) return
      const maxIndex = Math.max(reviewCount - 1, 0)
      const target = Math.min(Math.max(index, 0), maxIndex)
      rail.scrollTo({ left: target * step, behavior: environmentPaused ? 'auto' : 'smooth' })
      setActiveIndex(target)
    },
    [environmentPaused, reviewCount, scrollStep],
  )

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return undefined

    syncActiveIndex()
    rail.addEventListener('scroll', syncActiveIndex, { passive: true })
    window.addEventListener('resize', syncActiveIndex)

    return () => {
      rail.removeEventListener('scroll', syncActiveIndex)
      window.removeEventListener('resize', syncActiveIndex)
    }
  }, [syncActiveIndex])

  useEffect(() => {
    if (!autoPlaying || !inView) return undefined
    const timer = window.setInterval(() => move(1), 5500)
    return () => window.clearInterval(timer)
  }, [autoPlaying, inView, move])

  const pauseHandlers = {
    onMouseEnter: () => setHoverPaused(true),
    onMouseLeave: () => setHoverPaused(false),
    onFocusCapture: () => setFocusPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false)
    },
  }

  return { railRef, pauseHandlers, activeIndex, goToIndex }
}