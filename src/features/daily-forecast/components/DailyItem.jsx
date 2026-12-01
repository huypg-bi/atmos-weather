import WeatherIcon from '@/shared/components/WeatherIcon'
import { formatWeekday } from '@/shared/utils/formatDate'
import { formatTemperature } from '@/shared/utils/formatTemperature'
import '../styles/DailyItem.css'

export default function DailyItem({ date, weatherCode, min, max, unit }) {
  return (
    <li className="daily-item">
      <span>{formatWeekday(date)}</span>
      <WeatherIcon code={weatherCode} />
      <span className="daily-item__temperature" title="Thấp nhất / cao nhất">
        {formatTemperature(min, unit)} / {formatTemperature(max, unit)}
      </span>
    </li>
  )
}
