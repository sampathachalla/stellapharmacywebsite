export const navigationItems = Object.freeze([
  { id: 'home', label: 'Home', href: '#home', priority: 1, mobileVisible: true },
  { id: 'prescriptions', label: 'Prescriptions', href: '#prescriptions', priority: 2, mobileVisible: true },
  { id: 'services', label: 'Services', href: '#services', priority: 3, mobileVisible: true },
  { id: 'reviews', label: 'Reviews', href: '#reviews', priority: 4, mobileVisible: true },
  { id: 'contact-hours', label: 'Contact & Hours', href: '#contact-hours', priority: 5, mobileVisible: true },
])

export const SECTION_IDS = Object.freeze(navigationItems.map(({ id }) => id))
