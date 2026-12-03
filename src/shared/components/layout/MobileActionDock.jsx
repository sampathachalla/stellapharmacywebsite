import { Button } from '../ui/Button.jsx'

export function MobileActionDock({ actions = [] }) {
  const available = actions.filter((action) => action.href && action.href !== 'PENDING_APPROVAL').slice(0, 2)
  if (!available.length) return null
  return <aside className="mobile-action-dock" aria-label="Quick actions">{available.map((action) => <Button key={action.label} href={action.href} variant={action.variant ?? 'secondary'} size="compact">{action.label}</Button>)}</aside>
}
