import { Theme } from '@astryxdesign/core/theme'
import { BrowserRouter } from 'react-router'
import { stellaTheme } from '../shared/styles/stellaTheme.js'
import { MotionPauseProvider } from '../shared/components/layout/MotionPauseProvider.jsx'

export function AppProviders({ children }) {
  return (
    <Theme theme={stellaTheme} mode="light">
      <BrowserRouter>
        <MotionPauseProvider>{children}</MotionPauseProvider>
      </BrowserRouter>
    </Theme>
  )
}

