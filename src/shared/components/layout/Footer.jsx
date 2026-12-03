import { MapPin, Phone } from 'lucide-react'
import { brandLogo } from '../../constants/brand.js'

export function Footer({ name, addressLines, phone, navItems }) {
  const validAddress = Array.isArray(addressLines) ? addressLines : []
  const hasPhone = Boolean(phone?.href && phone.href !== 'PENDING_APPROVAL')

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <a className="site-footer__brand" href="#home" aria-label={`${name} home`}>
            <img
              className="site-footer__logo"
              src={brandLogo.src}
              alt=""
              width={brandLogo.width}
              height={brandLogo.height}
              loading="lazy"
              decoding="async"
            />
            <span className="sr-only">{name}</span>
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
          <p>© {new Date().getFullYear()} {name}</p>
        </div>
      </div>
    </footer>
  )
}
