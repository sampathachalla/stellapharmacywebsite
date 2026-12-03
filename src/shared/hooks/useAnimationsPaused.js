import { createContext, useContext } from 'react'

export const MotionPauseContext = createContext(null)

export function useAnimationsPaused() {
  const context = useContext(MotionPauseContext)
  if (!context) throw new Error('useAnimationsPaused must be used within MotionPauseProvider')
  return context
}
