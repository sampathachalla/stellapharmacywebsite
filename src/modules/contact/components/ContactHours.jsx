import { Badge, Card, Divider } from '@astryxdesign/core'
import { Clock, MapPin, Phone } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { IconLabel } from '../../../shared/components/ui/IconLabel.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { formatHoursLabel, getTodayStatus } from '../lib/hours.js'
import { PendingValue } from './PendingValue.jsx'

export function ContactHours({ info }) {
  const today = getTodayStatus(info.hours)
  const phoneReady = info.phoneHref && info.phoneHref !== 'PENDING_APPROVAL'
  const directionsReady = info.directionsHref && info.directionsHref !== 'PENDING_APPROVAL'

  return (
    <PageSection id="contact-hours" labelledBy="contact-hours-heading">
      <div className="contact-hours">
        <div className="contact-hours__content">
          <div className="contact-hours__header">
            <SectionHeading as="h2" id="contact-hours-heading" title="Plan your visit" />
            <Badge
              variant={today.isOpen ? 'green' : 'neutral'}
              icon={<Clock aria-hidden="true" size={14} />}
              label={today.label}
            />
          </div>

          <Card variant="default" padding={5} elevation="low" className="contact-card">
            <div className="contact-details">
              <IconLabel icon={Phone}>
                {phoneReady ? (
                  <a href={info.phoneHref}>{info.phoneDisplay}</a>
                ) : (
                  <PendingValue value={info.phoneDisplay} fallbackLabel="Phone pending approval" />
                )}
              </IconLabel>
              <IconLabel icon={MapPin}>
                <address>
                  <PendingValue value={info.addressLines} fallbackLabel="Address pending approval" />
                </address>
              </IconLabel>
              {directionsReady ? (
                <Button href={info.directionsHref} variant="secondary" target="_blank" rel="noopener noreferrer">
                  Get directions
                </Button>
              ) : (
                <PendingValue value={info.directionsHref} fallbackLabel="Directions pending approval" />
              )}
            </div>

            <Divider />

            <table className="hours-table">
              <caption>
                <Clock aria-hidden="true" size={18} />
                <span>Weekly hours</span>
              </caption>
              <tbody>
                {info.hours.map((entry) => {
                  const isToday = entry.day === today.dayName
                  return (
                    <tr key={entry.day} className={isToday ? 'is-today' : undefined}>
                      <th scope="row">
                        <span>{entry.day}</span>
                        {isToday ? <Badge variant="green" label="Today" /> : null}
                      </th>
                      <td>{formatHoursLabel(entry)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Card>
        </div>

        <MediaFrame mediaId="hours-capsule" aspectRatio="4 / 3" />
      </div>
    </PageSection>
  )
}
