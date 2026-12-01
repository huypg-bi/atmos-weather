/** Kích thước biểu đồ (px). Chiều ngang: mỗi giờ chiếm COLUMN_UNITS đơn vị viewBox. */
export const CHART_HEIGHT = 112
export const COLUMN_UNITS = 100
const HIGHEST_Y = 40
const LOWEST_Y = 80

/**
 * Tọa độ các điểm nhiệt độ: nóng nhất nằm cao nhất.
 * Giờ không có dữ liệu trả về null.
 */
export function getTemperatureChart(temperatures) {
  const values = temperatures.filter((value) => value != null)
  const min = Math.min(...values)
  const max = Math.max(...values)

  const points = temperatures.map((value, index) => {
    if (value == null) return null
    const ratio = max === min ? 0.5 : (max - value) / (max - min)

    return {
      x: (index + 0.5) * COLUMN_UNITS,
      y: HIGHEST_Y + ratio * (LOWEST_Y - HIGHEST_Y),
    }
  })

  const drawn = points.filter(Boolean)
  const line = drawn.map(({ x, y }) => `${x},${y}`).join(' ')
  const area = drawn.length
    ? `${drawn[0].x},${CHART_HEIGHT} ${line} ${drawn.at(-1).x},${CHART_HEIGHT}`
    : ''

  return { points, line, area, width: temperatures.length * COLUMN_UNITS }
}
