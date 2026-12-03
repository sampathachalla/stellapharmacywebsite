const PENDING = 'PENDING_APPROVAL'

export const businessInfo = Object.freeze({
  name: "Stella's Pharmacy",
  phoneDisplay: '(718) 272-8450',
  phoneHref: 'tel:+17182728450',
  phones: Object.freeze([
    { display: '(718) 272-8450', href: 'tel:+17182728450' },
    { display: '(718) 272-8451', href: 'tel:+17182728451' },
    { display: '(718) 272-8452', href: 'tel:+17182728452' },
  ]),
  faxDisplay: '(718) 272-4279',
  addressLines: Object.freeze(['8722 Glenwood Road', 'Brooklyn, NY, USA']),
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=8722+Glenwood+Road+Brooklyn+NY+11236',
  hours: Object.freeze([
    { day: 'Monday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Tuesday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Wednesday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Thursday', opens: '10:30', closes: '19:00', label: '10:30 AM–7:00 PM' },
    { day: 'Friday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Saturday', opens: '11:00', closes: '15:00', label: '11:00 AM–3:00 PM' },
    { day: 'Sunday', opens: null, closes: null, label: 'Closed' },
  ]),
  verifiedAt: '2026-12-03',
})

export function isPublishable(info) {
  const values = [info.phoneDisplay, info.phoneHref, info.addressLines, info.directionsHref]
  return Boolean(info.verifiedAt) && values.every((value) => value && value !== PENDING)
}