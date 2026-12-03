import { Button as AstryxButton } from '@astryxdesign/core'

const variantMap = {
  primary: 'primary',
  secondary: 'secondary',
  text: 'ghost',
  ghost: 'ghost',
  destructive: 'destructive',
}

/**
 * Project button wrapper powered by @astryxdesign/core Button.
 * Preserves the existing app prop contract while delegating rendering and
 * accessibility states to Astryx.
 */
export function Button({
  href,
  type = 'button',
  variant = 'primary',
  size = 'default',
  icon: Icon,
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  if (!href && !type) {
    throw new Error('Button requires a type when rendered as a button')
  }

  const resolvedLabel =
    typeof children === 'string' || typeof children === 'number'
      ? String(children)
      : props['aria-label'] || 'Action'

  const iconNode = Icon ? <Icon aria-hidden="true" size={18} strokeWidth={1.85} /> : undefined

  return (
    <AstryxButton
      {...props}
      href={href}
      type={href ? undefined : type}
      variant={variantMap[variant] ?? 'primary'}
      size={size === 'compact' ? 'md' : 'lg'}
      label={resolvedLabel}
      icon={iconNode}
      isLoading={loading}
      isDisabled={disabled}
      className={['stella-btn', className].filter(Boolean).join(' ')}
    >
      {children}
    </AstryxButton>
  )
}
