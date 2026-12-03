import { useEffect } from 'react'

export function useHashFocus() {
  useEffect(() => {
    const focusHashTarget = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id) return
      const target = document.getElementById(id)
      if (target) window.requestAnimationFrame(() => target.focus({ preventScroll: true }))
    }

    const handleClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (link) window.setTimeout(focusHashTarget, 0)
    }

    focusHashTarget()
    window.addEventListener('hashchange', focusHashTarget)
    document.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('hashchange', focusHashTarget)
      document.removeEventListener('click', handleClick)
    }
  }, [])
}
