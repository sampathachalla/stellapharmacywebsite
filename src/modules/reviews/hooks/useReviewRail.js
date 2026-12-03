import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useAnimationsPaused } from '../../../shared/hooks/useAnimationsPaused.js'

export function useReviewRail() {
  const railRef = useRef(null)
  const inView = useInView(railRef, { amount: 0.35 })
  const { paused: environmentPaused } = useAnimationsPaused()
  const [userPaused, setUserPaused] = useState(false)
  const [temporaryPaused, setTemporaryPaused] = useState(false)
  const state = environmentPaused ? 'paused-by-environment' : userPaused ? 'paused-by-user' : 'playing'
  const move = (direction) => railRef.current?.scrollBy({ left: direction * railRef.current.clientWidth * 0.82, behavior: environmentPaused ? 'auto' : 'smooth' })

  useEffect(() => {
    if (state !== 'playing' || temporaryPaused || !inView) return undefined
    const timer = window.setInterval(() => move(1), 7000)
    return () => window.clearInterval(timer)
  }, [inView, state, temporaryPaused])

  return {
    state,
    railRef,
    next: () => move(1),
    prev: () => move(-1),
    togglePlay: () => setUserPaused((value) => !value),
    pauseHandlers: { onMouseEnter: () => setTemporaryPaused(true), onMouseLeave: () => setTemporaryPaused(false), onFocus: () => setTemporaryPaused(true), onBlur: (event) => { if (!event.currentTarget.contains(event.relatedTarget)) setTemporaryPaused(false) } },
  }
}
