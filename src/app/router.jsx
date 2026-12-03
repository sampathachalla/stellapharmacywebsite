import { Route, Routes } from 'react-router'
import { HomePage } from '../modules/home/index.js'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}

