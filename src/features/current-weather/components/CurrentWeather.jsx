import { useLocalTime } from '../hooks/useLocalTime'
import CurrentHeader from './CurrentHeader'
import CurrentSummary from './CurrentSummary'
import CurrentTemperature from './CurrentTemperature'
import '../styles/CurrentWeather.css'

/** `media` nằm cột trái, thông tin thời tiết nằm cột phải. */
export default function CurrentWeather({ location, forecast, unit, media, action }) {
  const { current, daily } = forecast
  // Hiện giờ thật; `current.time` chỉ là mốc số liệu, làm tròn 15 phút.
  const localTime = useLocalTime(forecast.utc_offset_seconds)

  return (
    <section className="card current" aria-label="Thời tiết hiện tại">
      <div className="current__media">{media}</div>
      <div className="current__info">
        <CurrentHeader location={location} time={localTime} action={action} />
        <CurrentTemperature temperature={current.temperature_2m} unit={unit} />
        <CurrentSummary current={current} daily={daily} unit={unit} />
      </div>
    </section>
  )
}
