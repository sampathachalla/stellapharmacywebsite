import { useEffect, useRef, useState } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(() => {
    if (typeof window === 'undefined') return sectionIds[0] ?? null
    const hash = decodeURIComponent(window.location.hash.slice(1))
    return sectionIds.includes(hash) ? hash : (sectionIds[0] ?? null)
  })
  const lockUntilRef = useRef(0)

  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return undefined

    const updateFromScroll = () => {
      if (Date.now() < lockUntilRef.current) return
      const offset = 160
      let current = elements[0].id
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id
        }
      }
      setActiveId(current)
    }

    const activateHash = (rawHash) => {
      const id = decodeURIComponent((rawHash || '').replace(/^#/, ''))
      if (sectionIds.includes(id)) {
        lockUntilRef.current = Date.now() + 900
        setActiveId(id)
      }
    }

    const onHashChange = () => activateHash(window.location.hash)
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]')
      if (link) activateHash(link.getAttribute('href'))
    }

    if (!window.location.hash) {
      updateFromScroll()
    }
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('click', onClick, true)
    }
  }, [sectionIds])

  return activeId
}
