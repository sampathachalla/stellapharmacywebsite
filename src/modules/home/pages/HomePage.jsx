import { ActionClose, businessInfo, ContactHours } from '../../contact/index.js'
import { PrescriptionDesk } from '../../prescription/index.js'
import { ReviewRail } from '../../reviews/index.js'
import { ServicesIndex } from '../../services/index.js'
import { Footer } from '../../../shared/components/layout/Footer.jsx'
import { Header } from '../../../shared/components/layout/Header.jsx'
import { MobileActionDock } from '../../../shared/components/layout/MobileActionDock.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { navigationItems, SECTION_IDS } from '../../../shared/constants/navigation.js'
import { useActiveSection } from '../../../shared/hooks/useActiveSection.js'
import { useHashFocus } from '../../../shared/hooks/useHashFocus.js'
import { Hero } from '../components/Hero.jsx'
import { PersonalCareStory } from '../components/PersonalCareStory.jsx'
import { heroContent } from '../data/homeContent.js'

export function HomePage() {
  useHashFocus()
  const activeId = useActiveSection(SECTION_IDS)
  const phone = { display: businessInfo.phoneDisplay, href: businessInfo.phoneHref }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header navItems={navigationItems} activeId={activeId} phone={phone} brandName={businessInfo.name} />
      <main id="main" tabIndex={-1}>
        <PageSection id="home" labelledBy="home-heading"><Hero content={heroContent} callHref={businessInfo.phoneHref} /></PageSection>
        <PrescriptionDesk callHref={businessInfo.phoneHref} />
        <ServicesIndex />
        <PersonalCareStory />
        <ReviewRail />
        <ContactHours info={businessInfo} />
        <ActionClose info={businessInfo} />
      </main>
      <Footer name={businessInfo.name} addressLines={businessInfo.addressLines} phone={phone} navItems={navigationItems} />
      <MobileActionDock actions={[{ label: 'Call', href: businessInfo.phoneHref }, { label: 'Transfer Rx', href: '#prescriptions', variant: 'primary' }]} />
    </>
  )
}
