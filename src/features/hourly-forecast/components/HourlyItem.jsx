import WeatherIcon from '@/shared/components/WeatherIcon'
import { formatHour } from '@/shared/utils/formatDate'
import { formatNumber } from '@/shared/utils/formatNumber'
import { formatTemperature } from '@/shared/utils/formatTemperature'
import { CHART_HEIGHT } from '../utils/getTemperatureChart'
import '../styles/HourlyItem.css'

export default function HourlyItem({ hour, point, unit }) {
  return (
    <li className="hourly-item">
      <span className="hourly-item__time">
        {hour.isNow ? 'Bây giờ' : formatHour(hour.time)}
      </span>
      <span className="hourly-item__rain" title="Xác suất mưa">
        {formatNumber(hour.precipitationProbability)}%
      </span>
      <WeatherIcon code={hour.weatherCode} isDay={hour.isDay} />
      {/* Ô vẽ: nhiệt độ và chấm tròn nằm đúng trên đường biểu đồ phía sau */}
      <span
        className="hourly-item__plot"
        style={{ height: CHART_HEIGHT, '--point-y': `${point?.y ?? CHART_HEIGHT / 2}px` }}
      >
        <span className="hourly-item__temperature">
          {formatTemperature(hour.temperature, unit)}
        </span>
        {point && <span className="hourly-item__dot" aria-hidden="true" />}
      </span>
    </li>
  )
}
