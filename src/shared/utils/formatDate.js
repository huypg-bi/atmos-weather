// Open-Meteo trả về giờ địa phương của thành phố, dạng "YYYY-MM-DDTHH:mm" (không kèm múi giờ).
// Vì vậy xử lý trực tiếp trên chuỗi để không bị lệch theo múi giờ của trình duyệt.

const WEEKDAYS = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
]

/** "2026-11-30T05:55" -> "05:55" */
export function formatTime(isoDateTime) {
  return isoDateTime?.slice(11, 16) || '--:--'
}

/** "2026-11-30" -> "Thứ Hai" */
export function formatWeekday(isoDate) {
  const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number)
  return WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
}

/** "2026-11-30" -> "30/11" */
export function formatDayMonth(isoDate) {
  const [, month, day] = isoDate.slice(0, 10).split('-')
  return `${day}/${month}`
}

/** "2026-11-30T21:45" -> "Thứ Hai, 30/11 • 21:45" */
export function formatFullDateTime(isoDateTime) {
  return `${formatWeekday(isoDateTime)}, ${formatDayMonth(isoDateTime)} • ${formatTime(isoDateTime)}`
}

/** "2026-11-30T05:55" -> "05" */
export function formatHour(isoDateTime) {
  return isoDateTime?.slice(11, 13) || '--'
}
