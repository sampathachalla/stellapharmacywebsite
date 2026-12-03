import { ClipboardCheck, PackageCheck, RefreshCw, Send, Truck } from 'lucide-react'

export const prescriptionActions = Object.freeze([
  { id: 'transfer', title: 'Transfer prescriptions', description: 'Move your prescriptions to Stella’s Pharmacy with direct support from our team.', mediaId: 'rx-transfer', icon: Send, actionLabel: 'Start a transfer', actionHref: '#contact-hours', featured: true },
  { id: 'refill', title: 'Refill prescriptions', description: 'Contact the pharmacy when it is time to prepare an eligible refill.', mediaId: 'rx-refill', icon: RefreshCw, actionLabel: 'Call about a refill', actionHref: null, featured: true },
  { id: 'prescriptions', title: 'Prescription support', description: 'Get clear, practical help with your prescription needs.', mediaId: 'rx-prescriptions', icon: ClipboardCheck, actionLabel: 'Call the pharmacy', actionHref: null, featured: false },
  { id: 'delivery', title: 'Free delivery', description: 'Ask the pharmacy whether delivery is available for your prescription.', mediaId: 'rx-delivery', icon: Truck, actionLabel: 'Ask about delivery', actionHref: null, featured: false },
])

export const packagingFeature = Object.freeze({ id: 'packaging', title: 'Multi-dose packaging', description: 'Organized packaging can make a medication routine easier to follow.', mediaId: 'rx-packaging', icon: PackageCheck })
