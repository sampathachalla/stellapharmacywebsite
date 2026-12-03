const headings = new Set(['h1', 'h2', 'h3'])

export function SectionHeading({ as: Tag, id, title, lead, align = 'start', className = '' }) {
  if (!headings.has(Tag)) throw new Error('SectionHeading requires as="h1", "h2", or "h3"')
  return (
    <div className={`section-heading section-heading--${align} ${className}`.trim()}>
      <Tag id={id}>{title}</Tag>
      {lead ? <p>{lead}</p> : null}
    </div>
  )
}
