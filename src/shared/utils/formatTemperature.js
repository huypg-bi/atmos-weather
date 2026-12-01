import { EMPTY_VALUE } from './formatNumber'

/** Đổi từ °C sang đơn vị đang chọn, ví dụ "27°". */
export function formatTemperature(celsius, unit) {
  if (celsius == null) return EMPTY_VALUE
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius
  return `${Math.round(value)}°`
}
