import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { useAnimationsPaused } from '../../../shared/hooks/useAnimationsPaused.js'
import { heroScrollPanels } from '../data/homeContent.js'

// The solid white backdrop slides in from the right once, at the start of the hero scroll, and stays open.
// All text panels sit stacked in one track that scrolls up through the white column.
// Each panel gets an equal slice of the scroll: it arrives by ARRIVE, holds centered until LEAVE,
// then scrolls up as the next panel arrives. The last panel holds until the hero scrolls away.
const OPEN_END = 0.3
const ARRIVE = 0.25
const LEAVE = 0.75

function buildBackdropTimeline(count) {
  return { input: [0, OPEN_END / count, 1], x: ['100%', '0%', '0%'] }
}

// The track is one panel tall and panels overflow below it, so translateY(-100%) moves exactly one panel.
function buildTrackTimeline(count) {
  const length = 1 / count
  const input = [0, ARRIVE * length]
  const y = ['100%', '0%']

  for (let index = 0; index < count - 1; index += 1) {
    input.push(index * length + LEAVE * length, (index + 1) * length + ARRIVE * length)
    y.push(`${-index * 100}%`, `${-(index + 1) * 100}%`)
  }

  input.push(1)
  y.push(`${-(count - 1) * 100}%`)
  return { input, y }
}

function HeroTextPanel({ panel }) {
  return (
    <article className={`landing-media-display__panel ${panel.intro ? 'landing-media-display__panel--intro' : ''}`}>
      {panel.brand ? <p className="landing-media-display__brand">{panel.brand}</p> : null}
      {panel.eyebrow ? <p className="landing-media-display__eyebrow">{panel.eyebrow}</p> : null}
      {panel.intro ? <h1>{panel.heading}</h1> : <h2>{panel.heading}</h2>}
      {panel.body ? <p className="landing-media-display__body">{panel.body}</p> : null}
      {panel.statements?.length ? (
        <div className="landing-media-display__statements">
          {panel.statements.map((statement) => <p key={statement}>{statement}</p>)}
        </div>
      ) : null}
      {panel.tagline ? <p className="landing-media-display__tagline">{panel.tagline}</p> : null}
    </article>
  )
}

export function LandingMediaDisplay({ mediaId, consultationMediaId, brand, heading, tagline }) {
  const sectionRef = useRef(null)
  const { paused } = useAnimationsPaused()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const panels = [{ id: 'intro', brand, heading, tagline, intro: true }, ...heroScrollPanels]
  const backdropTimeline = buildBackdropTimeline(panels.length)
  const trackTimeline = buildTrackTimeline(panels.length)
  const backdropX = useTransform(scrollYProgress, backdropTimeline.input, backdropTimeline.x)
  const trackY = useTransform(scrollYProgress, trackTimeline.input, trackTimeline.y)

  return (
    <section ref={sectionRef} id="home" className={`landing-media-display ${paused ? 'landing-media-display--paused' : ''}`} aria-label="Stella's Pharmacy">
      <div className="landing-media-display__stage">
        <MediaFrame mediaId={mediaId} priority decorative className="landing-media-display__media" />
        <MediaFrame mediaId={consultationMediaId} priority decorative className="landing-media-display__consultation" />
        <div className="landing-media-display__shade" aria-hidden="true" />
        <div className={`landing-media-display__story ${paused ? 'landing-media-display__story--static' : ''}`}>
          {paused ? (
            panels.map((panel) => <HeroTextPanel key={panel.id} panel={panel} />)
          ) : (
            <>
              <motion.div className="landing-media-display__backdrop" aria-hidden="true" style={{ x: backdropX }} />
              <motion.div className="landing-media-display__track" style={{ y: trackY }}>
                {panels.map((panel) => <HeroTextPanel key={panel.id} panel={panel} />)}
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
