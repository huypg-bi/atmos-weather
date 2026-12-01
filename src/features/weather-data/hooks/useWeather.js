import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { getErrorMessage } from '@/shared/services/errorMessage'
import { fetchForecast } from '../services/weatherService'

/**
 * Tải dự báo cho địa điểm đang chọn.
 * `weather` luôn đi kèm đúng địa điểm của nó, nên khi tải địa điểm mới
 * (hoặc tải lỗi) dữ liệu cũ vẫn hiển thị chính xác.
 */
export function useWeather(location) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ key: null, weather: null, error: '' })
  const requestKey = location ? `${location.id}#${reloadCount}` : null

  useEffect(() => {
    if (!location) return undefined
    const controller = new AbortController()

    fetchForecast(location, { signal: controller.signal })
      .then((forecast) => {
        setResult({ key: requestKey, weather: { location, forecast }, error: '' })
      })
      .catch((error) => {
        if (axios.isCancel(error)) return
        setResult((previous) => ({
          key: requestKey,
          weather: previous.weather,
          error: getErrorMessage(error),
        }))
      })

    return () => controller.abort()
  }, [location, requestKey])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  const isLoading = requestKey === null || result.key !== requestKey

  return {
    weather: result.weather,
    error: isLoading ? '' : result.error,
    isLoading,
    reload,
  }
}
