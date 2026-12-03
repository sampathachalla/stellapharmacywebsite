import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { brandLogo as logo } from '../../../shared/constants/brand.js'

const closeDuration = 180
const touchThreshold = 10
const scrollKeys = { ArrowDown: 1, PageDown: 1, End: 1, ArrowUp: -1, PageUp: -1, Home: -1 }

// True when the panel itself still has room to scroll in that direction (long content scrolls before closing).
function panelCanScroll(panel, direction) {
  if (!panel) return false
  if (direction > 0) return panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1
  return panel.scrollTop > 0
}

export function ServiceDetailsDrawer({ service, side = 'right', onClose }) {
  const dialogRef = useRef(null)
  const closeTimerRef = useRef(null)
  const requestCloseRef = useRef(() => {})
  const [isClosing, setIsClosing] = useState(false)
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0 : closeDuration

  useEffect(() => {
    const dialog = dialogRef.current
    if (service && dialog && !dialog.open) {
      setIsClosing(false)
      closeTimerRef.current = null
      dialog.showModal()
    }

    return () => window.clearTimeout(closeTimerRef.current)
  }, [service])

  // Close automatically as soon as the visitor tries to scroll (wheel/trackpad, touch swipe, or scroll keys).
  useEffect(() => {
    const dialog = dialogRef.current
    if (!service || !dialog) return undefined

    const panel = () => dialog.querySelector('.service-details-drawer__panel')
    const closeIfPanelCannotScroll = (direction) => {
      if (direction !== 0 && !panelCanScroll(panel(), direction)) requestCloseRef.current()
    }

    let touchStartY = null
    const onWheel = (event) => closeIfPanelCannotScroll(Math.sign(event.deltaY))
    const onTouchStart = (event) => { touchStartY = event.touches[0]?.clientY ?? null }
    const onTouchMove = (event) => {
      const currentY = event.touches[0]?.clientY
      if (touchStartY === null || currentY === undefined) return
      const delta = touchStartY - currentY
      if (Math.abs(delta) > touchThreshold) closeIfPanelCannotScroll(Math.sign(delta))
    }
    const onKeyDown = (event) => {
      if (scrollKeys[event.key]) closeIfPanelCannotScroll(scrollKeys[event.key])
    }

    dialog.addEventListener('wheel', onWheel, { passive: true })
    dialog.addEventListener('touchstart', onTouchStart, { passive: true })
    dialog.addEventListener('touchmove', onTouchMove, { passive: true })
    dialog.addEventListener('keydown', onKeyDown)
    return () => {
      dialog.removeEventListener('wheel', onWheel)
      dialog.removeEventListener('touchstart', onTouchStart)
      dialog.removeEventListener('touchmove', onTouchMove)
      dialog.removeEventListener('keydown', onKeyDown)
    }
  }, [service])

  if (!service) return null

  const closedPosition = side === 'left' ? '-100%' : '100%'

  const requestClose = () => {
    // The timer ref guards against repeated scroll events firing before React re-renders.
    if (isClosing || closeTimerRef.current) return
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      dialogRef.current?.close()
      onClose()
    }, duration)
  }
  requestCloseRef.current = requestClose

  return (
    <dialog
      ref={dialogRef}
      className={`service-details-drawer service-details-drawer--${side}`}
      aria-labelledby="service-details-title"
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <motion.aside
        className="service-details-drawer__panel"
        initial={{ opacity: 0, x: closedPosition }}
        animate={{ opacity: isClosing ? 0 : 1, x: isClosing ? closedPosition : 0 }}
        transition={{ duration: duration / 1000, ease: 'easeOut' }}
      >
        <img
          className="service-details-drawer__logo"
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          decoding="async"
        />
        <button
          type="button"
          className="service-details-drawer__close"
          onClick={requestClose}
          aria-label="Close service details"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <p className="service-details-drawer__label">{service.details.label}</p>
        <h2 id="service-details-title">{service.details.heading}</h2>
        <div className="service-details-drawer__copy">
          {service.details.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </motion.aside>
    </dialog>
  )
}
