import { businessInfo, ContactHours } from '../../contact/index.js'
import { ReviewRail } from '../../reviews/index.js'
import { ServicesShowcase } from '../../services/index.js'
import { BackToTopButton } from '../../../shared/components/layout/BackToTopButton.jsx'
import { Footer } from '../../../shared/components/layout/Footer.jsx'
import { Header } from '../../../shared/components/layout/Header.jsx'
import { navigationItems, SECTION_IDS } from '../../../shared/constants/navigation.js'
import { useActiveSection } from '../../../shared/hooks/useActiveSection.js'
import { useHashFocus } from '../../../shared/hooks/useHashFocus.js'
import { LandingMediaDisplay } from '../components/LandingMediaDisplay.jsx'
import { heroContent } from '../data/homeContent.js'

const heroNavigationItems = navigationItems.filter(({ id }) => ['home', 'services', 'reviews', 'contact-hours'].includes(id))

export function HomePage() {
  useHashFocus()
  const activeId = useActiveSection(SECTION_IDS)
  const phone = { display: businessInfo.phoneDisplay, href: businessInfo.phoneHref }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <main id="main" tabIndex={-1}>
        <div className="hero-shell">
          <Header navItems={heroNavigationItems} activeId={activeId} showBrand={false} />
          <LandingMediaDisplay
            mediaId={heroContent.overlayMediaId}
            consultationMediaId={heroContent.consultationMediaId}
            brand={heroContent.bannerBrand}
            heading={heroContent.bannerHeading}
            tagline={heroContent.bannerTagline}
          />
        </div>
        <ServicesShowcase callHref={businessInfo.phoneHref} />
        <ReviewRail />
        <ContactHours info={businessInfo} />
      </main>
      <Footer name={businessInfo.name} addressLines={businessInfo.addressLines} phone={phone} navItems={navigationItems} />
      <BackToTopButton />
    </>
  )
}
