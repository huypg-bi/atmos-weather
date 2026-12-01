import { createCurrentLocation } from './defaultLocations'

// Ưu tiên độ chính xác cao (GPS) để tra đúng phường/xã.
const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 60 * 1000,
}

/** Bọc Geolocation API, trả kết quả về dạng địa điểm dùng trong ứng dụng. */
export function requestPosition(onSuccess, onError) {
  if (!navigator.geolocation) {
    // Giữ callback bất đồng bộ giống như API của trình duyệt.
    queueMicrotask(onError)
    return
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => onSuccess(createCurrentLocation(coords.latitude, coords.longitude)),
    onError,
    GEOLOCATION_OPTIONS,
  )
}
