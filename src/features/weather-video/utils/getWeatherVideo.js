import { getWeatherInfo } from '@/shared/utils/weatherCodes'

const RAIN_TYPES = ['drizzle', 'rain', 'showers', 'thunder']
const WINTER_TYPES = ['snow', 'sleet']
const COLD_CELSIUS = 10
const SUNSET_WINDOW_MINUTES = 60
const NIGHT_START_HOUR = 22

/** "2026-11-30T17:28" -> số phút tính từ 00:00 */
const toMinutes = (isoDateTime) =>
  Number(isoDateTime.slice(11, 13)) * 60 + Number(isoDateTime.slice(14, 16))

function isNearSunset(time, sunset) {
  if (!sunset || sunset.slice(0, 10) !== time.slice(0, 10)) return false
  return Math.abs(toMinutes(time) - toMinutes(sunset)) <= SUNSET_WINDOW_MINUTES
}

/** Khi trời đã tối: từ trưa đến trước 22h là buổi tối, còn lại là đêm. */
function isEvening(time) {
  const hour = Number(time.slice(11, 13))
  return hour >= 12 && hour < NIGHT_START_HOUR
}

/**
 * Tên video theo thời tiết và buổi trong ngày, ưu tiên từ trên xuống:
 * mưa/dông -> tuyết hoặc trời lạnh -> hoàng hôn -> ngày/tối/đêm.
 */
export function getWeatherVideo({ current, daily }) {
  const { icon } = getWeatherInfo(current.weather_code)
  const isDay = current.is_day === 1
  const temperature = current.temperature_2m

  if (RAIN_TYPES.includes(icon)) return 'rain'
  if (WINTER_TYPES.includes(icon) || (temperature != null && temperature <= COLD_CELSIUS)) {
    return isDay ? 'winter' : 'winter_night'
  }
  if (isNearSunset(current.time, daily.sunset[0])) return 'sunset'
  if (isDay) return 'sunny'
  return isEvening(current.time) ? 'evening' : 'night'
}
