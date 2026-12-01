const DIRECTIONS = [
  'Bắc',
  'Đông Bắc',
  'Đông',
  'Đông Nam',
  'Nam',
  'Tây Nam',
  'Tây',
  'Tây Bắc',
]

/** Góc gió (độ) -> tên hướng gió thổi đến từ đó, ví dụ 105 -> "Đông". */
export function getWindDirectionName(degrees) {
  if (degrees == null) return '--'
  return DIRECTIONS[Math.round(degrees / 45) % DIRECTIONS.length]
}
