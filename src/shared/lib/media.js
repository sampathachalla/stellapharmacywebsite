import heroVideo from '../../assets/stella_pharmacy_slow_motion-web.mp4'
import heroPoster from '../../assets/stella_pharmacy_slow_motion-poster.jpg'
import heroLeaf from '../../assets/Animated Pharmacy Leaf Motion.gif'
import heroLeafStill from '../../assets/stills/Animated Pharmacy Leaf Motion.png'
import heroConsultation from '../../assets/Stella’s Friendly Pharmacy Consultation (0.25x).gif'
import heroConsultationStatic from '../../assets/web/Stellas Friendly Pharmacy Consultation Static.jpg'
import pharmacist from '../../assets/web/Pharmacist Holding Medications in Pharmacy.avif'
import servicesHero from '../../assets/web/Futuristic Neon Healthcare HUD Panorama.avif'
import prescriptions from '../../assets/Animated Prescription Checklist Glow.gif'
import prescriptionsStill from '../../assets/stills/Animated Prescription Checklist Glow.png'
import transfer from '../../assets/Rx Transfer Glow Animation.gif'
import transferStill from '../../assets/stills/Rx Transfer Glow Animation.png'
import delivery from '../../assets/Animated Pharmacy Delivery Showcase.gif'
import deliveryStill from '../../assets/stills/Animated Pharmacy Delivery Showcase.png'
import packaging from '../../assets/Multi-Dose Medication Packaging Sequence (0.25x).gif'
import packagingStill from '../../assets/stills/Multi-Dose Medication Packaging Sequence (0.25x).png'
import refill from '../../assets/On-Time Prescription Refills Animation.gif'
import refillStill from '../../assets/stills/On-Time Prescription Refills Animation.png'
import immunizations from '../../assets/Animated Pharmacy Vaccination Shield Sequence.gif'
import immunizationsStill from '../../assets/stills/Animated Pharmacy Vaccination Shield Sequence.png'
import passport from '../../assets/Animated Passport Photo Session (0.25x).gif'
import passportStill from '../../assets/stills/Animated Passport Photo Session (0.25x).png'
import mtm from '../../assets/web/Medication Therapy Management Guide (1).avif'
import dmv from '../../assets/NY DMV Eye Exam Sequence (0.25x).gif'
import dmvStill from '../../assets/stills/NY DMV Eye Exam Sequence (0.25x).png'
import adherence from '../../assets/Animated Medication Adherence Checklist.gif'
import adherenceStill from '../../assets/stills/Animated Medication Adherence Checklist.png'
import otc from '../../assets/OTC Network Pharmacy Benefits Grid (0.25x).gif'
import otcStill from '../../assets/stills/OTC Network Pharmacy Benefits Grid (0.25x).png'
import medSync from '../../assets/web/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zNzNiYXRjaDE1LXByZXNlbnRhdGlvbi0wNC0yMTcta3pwaGk2YXkuanBn.avif'
import review1 from '../../assets/web/Courteous Professional Pharmacy Review.avif'
import review2 from '../../assets/web/Five-Star Community Pharmacy Review.avif'
import review3 from '../../assets/web/Five-Star Neighborhood Pharmacy Review.avif'
import review4 from '../../assets/web/Five-Star Personalized Pharmacy Review.avif'
import review5 from '../../assets/web/Five-Star Pharmacy Review.avif'
import review6 from '../../assets/web/Five-Star Pharmacy Testimonial.avif'
import review7 from '../../assets/web/Stella’s Five-Star Review Banner.avif'
import review8 from '../../assets/web/Stella’s Pharmacy Five-Star Review.avif'
import hoursCapsule from '../../assets/web/Blue Capsule in Scientific Setting.avif'
import brandLogo from '../../assets/stellas-pharmacy-logo-web.png'
import brandLogoMaster from '../../assets/stellas-pharmacy-logo.jpg'
import brandLogoReference from '../../assets/stellas-pharmacy-sign-reference.png'

function media(record) {
  return Object.freeze({ loading: 'lazy', fetchPriority: 'auto', ...record })
}

export const mediaById = Object.freeze({
  'hero-video': media({ id: 'hero-video', src: heroVideo, type: 'video', alt: '', width: 1280, height: 720, loading: 'eager', fetchPriority: 'high', poster: heroPoster, placement: 'home' }),
  'hero-leaf': media({ id: 'hero-leaf', src: heroLeaf, type: 'gif', alt: '', width: 720, height: 358, loading: 'eager', fetchPriority: 'high', reducedMotionFallback: heroLeafStill, placement: 'home' }),
  'hero-consultation': media({ id: 'hero-consultation', src: heroConsultation, type: 'gif', alt: '', width: 508, height: 508, loading: 'eager', fetchPriority: 'high', reducedMotionFallback: heroConsultationStatic, placement: 'home' }),
  pharmacist: media({ id: 'pharmacist', src: pharmacist, type: 'image', alt: 'Pharmacist holding medication packages inside a pharmacy', width: 1088, height: 1448, placement: 'care' }),
  'services-hero': media({ id: 'services-hero', src: servicesHero, type: 'image', alt: '', width: 1600, height: 800, placement: 'services' }),
  'rx-prescriptions': media({ id: 'rx-prescriptions', src: prescriptions, type: 'gif', alt: 'Animated prescription preparation checklist', width: 719, height: 358, reducedMotionFallback: prescriptionsStill, placement: 'prescriptions' }),
  'rx-transfer': media({ id: 'rx-transfer', src: transfer, type: 'gif', alt: 'Animated prescription transfer', width: 402, height: 414, reducedMotionFallback: transferStill, placement: 'prescriptions' }),
  'rx-delivery': media({ id: 'rx-delivery', src: delivery, type: 'gif', alt: 'Animated pharmacy delivery service', width: 414, height: 414, reducedMotionFallback: deliveryStill, placement: 'prescriptions' }),
  'rx-packaging': media({ id: 'rx-packaging', src: packaging, type: 'gif', alt: 'Animated multi-dose medication packaging', width: 484, height: 494, reducedMotionFallback: packagingStill, placement: 'prescriptions' }),
  'rx-refill': media({ id: 'rx-refill', src: refill, type: 'gif', alt: 'Animated on-time prescription refill', width: 414, height: 414, reducedMotionFallback: refillStill, placement: 'prescriptions' }),
  'svc-immunizations': media({ id: 'svc-immunizations', src: immunizations, type: 'gif', alt: 'Animated immunization shield', width: 508, height: 508, reducedMotionFallback: immunizationsStill, placement: 'services' }),
  'svc-passport': media({ id: 'svc-passport', src: passport, type: 'gif', alt: 'Animated passport photo service', width: 508, height: 508, reducedMotionFallback: passportStill, placement: 'services' }),
  'svc-mtm': media({ id: 'svc-mtm', src: mtm, type: 'image', alt: 'Medication therapy management guide', width: 1256, height: 1256, placement: 'services' }),
  'svc-dmv': media({ id: 'svc-dmv', src: dmv, type: 'gif', alt: 'Animated New York DMV vision testing service', width: 508, height: 508, reducedMotionFallback: dmvStill, placement: 'services' }),
  'svc-adherence': media({ id: 'svc-adherence', src: adherence, type: 'gif', alt: 'Animated medication adherence checklist', width: 414, height: 413, reducedMotionFallback: adherenceStill, placement: 'services' }),
  'svc-otc': media({ id: 'svc-otc', src: otc, type: 'gif', alt: 'Animated OTC card benefits grid', width: 508, height: 499, reducedMotionFallback: otcStill, placement: 'services' }),
  'svc-med-sync': media({ id: 'svc-med-sync', src: medSync, type: 'image', alt: 'Capsules on a blue medical technology background', width: 800, height: 456, placement: 'services' }),
  'review-1': media({ id: 'review-1', src: review1, type: 'image', alt: 'Courteous professional pharmacy review', width: 1600, height: 536, placement: 'reviews' }),
  'review-2': media({ id: 'review-2', src: review2, type: 'image', alt: 'Five-star community pharmacy review', width: 1600, height: 536, placement: 'reviews' }),
  'review-3': media({ id: 'review-3', src: review3, type: 'image', alt: 'Five-star neighborhood pharmacy review', width: 1600, height: 536, placement: 'reviews' }),
  'review-4': media({ id: 'review-4', src: review4, type: 'image', alt: 'Five-star personalized pharmacy review', width: 1600, height: 536, placement: 'reviews' }),
  'review-5': media({ id: 'review-5', src: review5, type: 'image', alt: 'Five-star pharmacy review', width: 1600, height: 536, placement: 'reviews' }),
  'review-6': media({ id: 'review-6', src: review6, type: 'image', alt: 'Five-star pharmacy testimonial', width: 1600, height: 536, placement: 'reviews' }),
  'review-7': media({ id: 'review-7', src: review7, type: 'image', alt: "Stella's five-star review banner", width: 1600, height: 536, placement: 'reviews' }),
  'review-8': media({ id: 'review-8', src: review8, type: 'image', alt: "Stella's Pharmacy five-star review", width: 1600, height: 536, placement: 'reviews' }),
  'hours-capsule': media({ id: 'hours-capsule', src: hoursCapsule, type: 'image', alt: 'Blue capsule in a scientific setting', width: 1600, height: 984, placement: 'contact-hours' }),
  'brand-logo': media({
    id: 'brand-logo',
    src: brandLogo,
    type: 'image',
    alt: "Stella's Pharmacy logo",
    width: 903,
    height: 297,
    loading: 'eager',
    fetchPriority: 'high',
    placement: 'global',
  }),
  'brand-logo-master': media({
    id: 'brand-logo-master',
    src: brandLogoMaster,
    type: 'image',
    alt: "Stella's Pharmacy logo artwork",
    width: 1024,
    height: 571,
    placement: 'global',
  }),
  'brand-logo-reference': media({
    id: 'brand-logo-reference',
    src: brandLogoReference,
    type: 'image',
    alt: "Stella's Pharmacy storefront sign",
    width: 322,
    height: 212,
    placement: 'global',
  }),
})

export function getMedia(id) {
  const record = mediaById[id]
  if (!record && import.meta.env.DEV) throw new Error(`Unknown media id: ${id}`)
  return record ?? null
}
