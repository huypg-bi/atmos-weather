export function getLocationId(latitude, longitude) {
  return `${latitude.toFixed(3)},${longitude.toFixed(3)}`
}

/** Chuẩn hóa dữ liệu địa điểm dùng chung trong toàn ứng dụng. */
export function createLocation({ name, admin1, country, latitude, longitude }) {
  return {
    id: getLocationId(latitude, longitude),
    name,
    admin1: admin1 ?? '',
    country: country ?? '',
    latitude,
    longitude,
  }
}

export function getLocationSubtitle({ name, admin1, country }) {
  return [admin1 !== name && admin1, country].filter(Boolean).join(', ')
}

export function isValidLocation(value) {
  return (
    typeof value?.id === 'string' &&
    typeof value.name === 'string' &&
    Number.isFinite(value.latitude) &&
    Number.isFinite(value.longitude)
  )
}
