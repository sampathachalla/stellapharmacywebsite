import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useInView } from 'motion/react'
import { getMedia } from '../../lib/media.js'
import { useAnimationsPaused } from '../../hooks/useAnimationsPaused.js'

export function MediaFrame({ mediaId, aspectRatio, priority = false, decorative = false, pausable = false, className = '' }) {
  const media = getMedia(mediaId)
  const { paused, togglePaused } = useAnimationsPaused()
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const inView = useInView(frameRef, { margin: '200px' })
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (media?.type !== 'video' || !videoRef.current) return
    if (paused || !inView) videoRef.current.pause()
    else videoRef.current.play().catch(() => undefined)
  }, [inView, media?.type, paused])

  if (!media) return null
  const staticGif = media.type === 'gif' && (paused || !inView) && media.reducedMotionFallback
  const alt = decorative ? '' : media.alt

  return (
    <figure ref={frameRef} className={`media-frame ${failed ? 'media-frame--failed' : ''} ${className}`.trim()} style={aspectRatio ? { aspectRatio } : undefined}>
      {failed ? (
        <div className="media-frame__fallback" role="img" aria-label={alt || 'Media unavailable'} />
      ) : media.type === 'video' ? (
        <video ref={videoRef} muted playsInline loop poster={media.poster} preload={priority ? 'auto' : 'metadata'} width={media.width} height={media.height} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : alt} onError={() => setFailed(true)}>
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        <img src={staticGif || media.src} width={media.width} height={media.height} loading={priority ? 'eager' : media.loading} fetchPriority={priority ? 'high' : media.fetchPriority} decoding="async" alt={alt} aria-hidden={decorative || undefined} onError={() => setFailed(true)} />
      )}
      {pausable ? (
        <button type="button" className="media-frame__control" onClick={togglePaused} aria-label={paused ? 'Play animations' : 'Pause animations'} aria-pressed={paused}>
          {paused ? <Play aria-hidden="true" size={20} /> : <Pause aria-hidden="true" size={20} />}
        </button>
      ) : null}
    </figure>
  )
}
