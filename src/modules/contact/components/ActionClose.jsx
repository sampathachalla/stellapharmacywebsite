import { MapPin, Phone } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button.jsx'

export function ActionClose({ info }) {
  const actions = [
    { label: 'Call the pharmacy', href: info.phoneHref, icon: Phone },
    { label: 'Get directions', href: info.directionsHref, icon: MapPin },
  ].filter(({ href }) => href && href !== 'PENDING_APPROVAL')

  if (!actions.length) return null

  return (
    <aside className="action-close">
      <div className="container action-close__inner">
        <h2>Ready when you need us</h2>
        <div className="action-close__buttons">
          {actions.map((action, index) => (
            <Button
              key={action.label}
              href={action.href}
              variant={index ? 'secondary' : 'primary'}
              icon={action.icon}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </aside>
  )
}
