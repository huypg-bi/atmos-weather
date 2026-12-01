const UV_LEVELS = [
  { max: 3, label: 'Thấp' },
  { max: 6, label: 'Trung bình' },
  { max: 8, label: 'Cao' },
  { max: 11, label: 'Rất cao' },
  { max: Infinity, label: 'Cực kỳ cao' },
]

export function getUvLevel(uvIndex) {
  if (uvIndex == null) return 'Không có dữ liệu'
  return UV_LEVELS.find((level) => uvIndex < level.max).label
}
