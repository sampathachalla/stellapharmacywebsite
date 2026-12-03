import * as stylex from '@stylexjs/stylex'
import { Pill } from 'lucide-react'
import { motion } from 'motion/react'
import { Route, Routes } from 'react-router'

const styles = stylex.create({
  root: {
    minHeight: '100vh',
  },
})

function BlankPage() {
  return (
    <motion.main {...stylex.props(styles.root)} className="min-h-screen">
      <Pill aria-hidden="true" className="hidden" />
    </motion.main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="*" element={<BlankPage />} />
    </Routes>
  )
}

export default App

