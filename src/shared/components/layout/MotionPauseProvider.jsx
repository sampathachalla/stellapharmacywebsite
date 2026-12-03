import { useMemo, useState } from 'react'
import { MotionPauseContext } from '../../hooks/useAnimationsPaused.js'
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js'

export function MotionPauseProvider({ children }) {
  const reducedMotion = useReducedMotionPreference()
  const [userPaused, setUserPaused] = useState(false)
  const value = useMemo(
    () => ({
      paused: reducedMotion || userPaused,
      userPaused,
      togglePaused: () => setUserPaused((current) => !current),
    }),
    [reducedMotion, userPaused],
  )

  return <MotionPauseContext.Provider value={value}>{children}</MotionPauseContext.Provider>
}
