import { getWeatherIconSource } from '@/shared/utils/weatherIconSources'
import { getWeatherInfo } from '@/shared/utils/weatherCodes'
import '@/shared/styles/WeatherIcon.css'

/** Icon thời tiết phong cách pixel (ảnh trong src/assets/icons). */
export default function WeatherIcon({ code, isDay = true, size = 44 }) {
  const { icon, label } = getWeatherInfo(code)

  return (
    <img
      className="weather-icon"
      src={getWeatherIconSource(icon, isDay)}
      width={size}
      height={size}
      alt={label}
      title={label}
      draggable="false"
    />
  )
}
