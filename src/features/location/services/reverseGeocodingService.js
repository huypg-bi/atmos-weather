import { reverseGeocodingClient } from '@/shared/services/apiClient'
import { toPlaceName } from '../utils/toPlaceName'

/** Đổi tọa độ thành tên địa điểm. Trả về null nếu không xác định được. */
export async function reverseGeocode({ latitude, longitude }, { signal } = {}) {
  const { data } = await reverseGeocodingClient.get('/reverse-geocode-client', {
    params: { latitude, longitude, localityLanguage: 'vi' },
    signal,
  })

  return toPlaceName(data)
}
