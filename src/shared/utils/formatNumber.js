export const EMPTY_VALUE = '--'

/** Làm tròn số để hiển thị; API có thể trả về null cho một số khu vực. */
export function formatNumber(value, digits = 0) {
  if (value == null) return EMPTY_VALUE
  return value.toLocaleString('vi-VN', {
    maximumFractionDigits: digits,
    useGrouping: false,
  })
}
