const toneClasses = { paper: 'page-section--paper', well: 'page-section--well', ink: 'page-section--ink' }

export function PageSection({ id, labelledBy, tone = 'paper', className = '', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} tabIndex={-1} className={`page-section ${toneClasses[tone]} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  )
}
