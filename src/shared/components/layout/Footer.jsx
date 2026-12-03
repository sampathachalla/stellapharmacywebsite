import { Divider } from '@astryxdesign/core'
import { MapPin, Phone, Plus } from 'lucide-react'

export function Footer({ name, addressLines, phone, navItems }) {
  const validAddress = Array.isArray(addressLines) ? addressLines : []
  const hasPhone = Boolean(phone?.href && phone.href !== 'PENDING_APPROVAL')

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <a className="site-footer__brand" href="#home">
            <span className="site-header__mark site-header__mark--inverse" aria-hidden="true">
              <Plus size={16} strokeWidth={2.5} />
            </span>
            <span>{name}</span>
          </a>

          {validAddress.length ? (
            <address className="site-footer__meta">
              <MapPin aria-hidden="true" size={16} />
              <span>
                {validAddress.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </span>
            </address>
          ) : null}

          {hasPhone ? (
            <a className="site-footer__meta" href={phone.href}>
              <Phone aria-hidden="true" size={16} />
              <span>{phone.display}</span>
            </a>
          ) : null}
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__bottom">
          <Divider />
          <p>© {new Date().getFullYear()} {name}</p>
        </div>
      </div>
    </footer>
  )
}
