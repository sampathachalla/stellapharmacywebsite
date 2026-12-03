import { Badge } from '@astryxdesign/core'
import { Clock, MapPin, Navigation, Phone, Printer } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { formatHoursLabel, getTodayStatus } from '../lib/hours.js'
import { PendingValue } from './PendingValue.jsx'

export function ContactHours({ info }) {
  const today = getTodayStatus(info.hours)
  const directionsReady = info.directionsHref && info.directionsHref !== 'PENDING_APPROVAL'
  const phones =
    info.phones?.filter((entry) => entry.href && entry.href !== 'PENDING_APPROVAL') ??
    (info.phoneHref && info.phoneHref !== 'PENDING_APPROVAL'
      ? [{ display: info.phoneDisplay, href: info.phoneHref }]
      : [])
  const hasFax = Boolean(info.faxDisplay && info.faxDisplay !== 'PENDING_APPROVAL')

  return (
    <PageSection id="contact-hours" labelledBy="contact-hours-heading" className="contact-hours-section">
      <div className="contact-hours__header">
        <div className="contact-hours__title-group">
          <h2 id="contact-hours-heading">Ready when you need us</h2>
          <p className="contact-hours__lead">
            Check today&apos;s counter hours or reach our neighborhood pharmacy team.
          </p>
        </div>

        <div className={`contact-status${today.isOpen ? ' contact-status--open' : ''}`}>
          <Clock aria-hidden="true" size={15} />
          <span>{today.label}</span>
        </div>
      </div>

      <div className="contact-hours">
        <div className="hours-card">
          <div className="hours-card__header">
            <div className="hours-card__title">
              <span className="hours-card__icon" aria-hidden="true">
                <Clock size={18} strokeWidth={2} />
              </span>
              <h3>Weekly hours</h3>
            </div>
            <span className="hours-card__meta">7 days a week</span>
          </div>

          <table className="hours-table">
            <caption className="sr-only">Weekly pharmacy hours</caption>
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
        </div>

        <aside className="visit-card" aria-label="Pharmacy contact and location">
          <MediaFrame mediaId="hours-capsule" aspectRatio="16 / 9" className="visit-card__media" />
          <div className="visit-card__body">
            <h3>Contact &amp; location</h3>
            <ul className="contact-details">
              <li className="contact-details__item">
                <span className="contact-details__icon" aria-hidden="true">
                  <Phone size={17} strokeWidth={2} />
                </span>
                <div className="contact-details__content">
                  <span className="contact-details__label">Phone</span>
                  {phones.length ? (
                    <ul className="contact-details__phones">
                      {phones.map((entry) => (
                        <li key={entry.href}>
                          <a href={entry.href} className="contact-details__link">
                            {entry.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <PendingValue value={info.phoneDisplay} fallbackLabel="Phone pending approval" />
                  )}
                </div>
              </li>

              <li className="contact-details__item">
                <span className="contact-details__icon" aria-hidden="true">
                  <MapPin size={17} strokeWidth={2} />
                </span>
                <div className="contact-details__content">
                  <span className="contact-details__label">Address</span>
                  <address>
                    <PendingValue value={info.addressLines} fallbackLabel="Address pending approval" />
                  </address>
                </div>
              </li>

              {hasFax ? (
                <li className="contact-details__item">
                  <span className="contact-details__icon" aria-hidden="true">
                    <Printer size={17} strokeWidth={2} />
                  </span>
                  <div className="contact-details__content">
                    <span className="contact-details__label">Fax</span>
                    <span className="contact-details__text">{info.faxDisplay}</span>
                  </div>
                </li>
              ) : null}
            </ul>

            <div className="visit-card__action">
              {directionsReady ? (
                <Button
                  href={info.directionsHref}
                  variant="secondary"
                  icon={Navigation}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </Button>
              ) : (
                <PendingValue value={info.directionsHref} fallbackLabel="Directions pending approval" />
              )}
            </div>
          </div>
        </aside>
      </div>
    </PageSection>
  )
}
