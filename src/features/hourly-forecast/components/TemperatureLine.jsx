import { useId } from 'react'
import { CHART_HEIGHT } from '../utils/getTemperatureChart'
import '../styles/TemperatureLine.css'

/** Đường nhiệt độ và vùng tô mờ bên dưới (hình vẽ dữ liệu, không phải icon). */
export default function TemperatureLine({ chart }) {
  const gradientId = useId()

  return (
    <svg
      className="temperature-line"
      viewBox={`0 0 ${chart.width} ${CHART_HEIGHT}`}
      height={CHART_HEIGHT}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop className="temperature-line__stop" offset="0.35" />
          <stop className="temperature-line__stop temperature-line__stop--end" offset="1" />
        </linearGradient>
      </defs>
      <polygon points={chart.area} fill={`url(#${gradientId})`} />
      <polyline className="temperature-line__path" points={chart.line} />
    </svg>
  )
}
