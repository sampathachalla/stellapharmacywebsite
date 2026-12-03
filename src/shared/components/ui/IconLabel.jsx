export function IconLabel({ icon: Icon, children, size = 20, className = '' }) {
  return (
    <span className={`icon-label ${className}`.trim()}>
      <Icon aria-hidden="true" size={size} strokeWidth={1.8} />
      <span>{children}</span>
    </span>
  )
}
