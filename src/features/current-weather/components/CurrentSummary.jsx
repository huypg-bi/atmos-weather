import { formatTemperature } from '@/shared/utils/formatTemperature'
import { getWeatherInfo } from '@/shared/utils/weatherCodes'
import '../styles/CurrentSummary.css'

export default function CurrentSummary({ current, daily, unit }) {
  const { label } = getWeatherInfo(current.weather_code)

  return (
    <footer>
      <p className="current-summary__description">{label}</p>
      <p className="current-summary__detail">
        Cảm giác như {formatTemperature(current.apparent_temperature, unit)}
      </p>
      <p className="current-summary__detail">
        Cao {formatTemperature(daily.temperature_2m_max[0], unit)} • Thấp{' '}
        {formatTemperature(daily.temperature_2m_min[0], unit)}
      </p>
    </footer>
  )
}
