import { createLocation } from '@/shared/utils/location'

export const DEFAULT_LOCATION = createLocation({
  name: 'TP. Hồ Chí Minh',
  country: 'Việt Nam',
  latitude: 10.823,
  longitude: 106.6296,
})

/** Vị trí lấy từ thiết bị; tên thật được bổ sung bởi useNamedLocation. */
export function createCurrentLocation(latitude, longitude) {
  return {
    ...createLocation({ name: 'Vị trí của bạn', latitude, longitude }),
    isCurrent: true,
  }
}
