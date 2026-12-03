export function PendingValue({ value, fallbackLabel = 'Pending approval' }) {
  const pending = value == null || value === 'PENDING_APPROVAL'
  if (pending) return <span className="pending-value"><span aria-hidden="true">{fallbackLabel}</span><span className="sr-only">This information is pending owner approval.</span></span>
  if (Array.isArray(value)) return <>{value.map((line) => <span key={line}>{line}<br /></span>)}</>
  return <>{value}</>
}
