import { useEffect } from 'react'
import { getWeatherTheme } from '../utils/getWeatherTheme'

/** Đổi nền trang theo thời tiết hiện tại (mặc định là nền đêm). */
export function useWeatherTheme(current) {
  const theme = current
    ? getWeatherTheme(current.weather_code, current.is_day === 1)
    : 'night'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
}
