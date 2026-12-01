import { useEffect, useState } from 'react'
import { reverseGeocode } from '../services/reverseGeocodingService'

/**
 * Với vị trí hiện tại của người dùng, bổ sung tên địa điểm thật.
 * Các địa điểm khác (đã có tên) được trả về nguyên vẹn.
 * Nếu tra cứu lỗi, vẫn hiển thị "Vị trí của bạn".
 */
export function useNamedLocation(location) {
  const [result, setResult] = useState({ id: null, place: null })
  const target = location?.isCurrent ? location : null

  useEffect(() => {
    if (!target) return undefined
    const controller = new AbortController()

    reverseGeocode(target, { signal: controller.signal })
      .then((place) => setResult({ id: target.id, place }))
      .catch(() => {})

    return () => controller.abort()
  }, [target])

  if (!target || result.id !== target.id || !result.place) return location
  return { ...target, ...result.place, isNamed: true }
}
