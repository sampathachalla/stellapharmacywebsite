function formatTime(value) {
  const [hourValue, minutes] = value.split(':').map(Number)
  const period = hourValue >= 12 ? 'PM' : 'AM'
  const hour = hourValue % 12 || 12
  return `${hour}:${String(minutes).padStart(2, '0')} ${period}`
}

export function formatHoursLabel({ opens, closes }) {
  if (!opens && !closes) return 'Closed'
  return `${formatTime(opens)}–${formatTime(closes)}`
}

export function getTodayStatus(hours, date = new Date()) {
  const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
  const today = hours.find(({ day }) => day === dayName)
  if (!today || !today.opens || !today.closes) return { dayName, isOpenNow: false, label: 'Closed today' }
  const current = date.getHours() * 60 + date.getMinutes()
  const [openHour, openMinute] = today.opens.split(':').map(Number)
  const [closeHour, closeMinute] = today.closes.split(':').map(Number)
  const isOpenNow = current >= openHour * 60 + openMinute && current < closeHour * 60 + closeMinute
  return { dayName, isOpenNow, label: isOpenNow ? `Open now, until ${formatTime(today.closes)}` : `Closed now, ${formatHoursLabel(today)}` }
}
