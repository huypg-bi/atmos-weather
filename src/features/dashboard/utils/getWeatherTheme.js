import { getWeatherInfo } from '@/shared/utils/weatherCodes'

/** Chọn tông màu nền theo thời tiết và ngày/đêm. */
export function getWeatherTheme(code, isDay) {
  const { icon } = getWeatherInfo(code)

  if (icon === 'thunder') return 'storm'
  if (['drizzle', 'rain', 'showers', 'sleet'].includes(icon)) return 'rain'
  if (!isDay) return 'night'
  if (['cloudy', 'fog', 'snow'].includes(icon)) return 'cloudy'
  return 'clear'
}
