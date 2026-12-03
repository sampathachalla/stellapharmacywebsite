export const servicesIntro = Object.freeze({ title: 'Care beyond the counter', lead: 'Explore clinical and everyday services available through Stella’s Pharmacy.', mediaId: 'services-hero' })

export const services = Object.freeze([
  { id: 'immunizations', title: 'Immunizations', description: 'Ask which vaccinations are currently available and appropriate for your needs.', mediaId: 'svc-immunizations', group: 'clinical', displayMode: 'featured', order: 1 },
  { id: 'medication-therapy-management', title: 'Medication Therapy Management', description: 'Review your medication routine with a pharmacist and bring questions about safe use.', mediaId: 'svc-mtm', group: 'clinical', displayMode: 'featured', order: 2 },
  { id: 'medication-adherence', title: 'Medication adherence', description: 'Practical support can help you follow an established medication schedule.', mediaId: 'svc-adherence', group: 'clinical', displayMode: 'standard', order: 3 },
  { id: 'medication-synchronization', title: 'Medication synchronization', description: 'Ask about coordinating eligible prescriptions around a more convenient pickup schedule.', mediaId: 'svc-med-sync', group: 'prescription', displayMode: 'standard', order: 4 },
  { id: 'dmv-vision', title: 'NYS DMV vision testing', description: 'Contact the pharmacy for current availability and requirements.', mediaId: 'svc-dmv', group: 'convenience', displayMode: 'compact', order: 5 },
  { id: 'passport-photos', title: 'Passport photos', description: 'Ask about photo availability before your visit.', mediaId: 'svc-passport', group: 'convenience', displayMode: 'compact', order: 6 },
  { id: 'otc-cards', title: 'OTC cards', description: 'Check eligible products and card participation with the pharmacy.', mediaId: 'svc-otc', group: 'convenience', displayMode: 'compact', order: 7 },
])
