const PENDING = 'PENDING_APPROVAL'

export const businessInfo = Object.freeze({
  name: "Stella's Pharmacy",
  phoneDisplay: PENDING,
  phoneHref: PENDING,
  addressLines: PENDING,
  directionsHref: PENDING,
  hours: Object.freeze([
    { day: 'Monday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Tuesday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Wednesday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Thursday', opens: '10:30', closes: '19:00', label: '10:30 AM–7:00 PM' },
    { day: 'Friday', opens: '10:30', closes: '18:30', label: '10:30 AM–6:30 PM' },
    { day: 'Saturday', opens: '11:00', closes: '15:00', label: '11:00 AM–3:00 PM' },
    { day: 'Sunday', opens: null, closes: null, label: 'Closed' },
  ]),
  verifiedAt: null,
})

export function isPublishable(info) {
  const values = [info.phoneDisplay, info.phoneHref, info.addressLines, info.directionsHref]
  return Boolean(info.verifiedAt) && values.every((value) => value && value !== PENDING)
}
