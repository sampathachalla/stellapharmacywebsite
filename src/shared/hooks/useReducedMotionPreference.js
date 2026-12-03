import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

function readMediaPreference() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReducedMotionPreference() {
  const motionPreference = useReducedMotion()
  const [fallbackPreference, setFallbackPreference] = useState(readMediaPreference)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setFallbackPreference(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return Boolean(motionPreference ?? fallbackPreference)
}
