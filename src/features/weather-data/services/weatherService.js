import { weatherClient } from '@/shared/services/apiClient'

// Hôm nay + 7 ngày tới.
const FORECAST_DAYS = 8

const FORECAST_FIELDS = {
  current: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'weather_code',
    'cloud_cover',
    'surface_pressure',
    'wind_speed_10m',
    'wind_direction_10m',
  ].join(','),
  hourly: [
    'temperature_2m',
    'precipitation_probability',
    'weather_code',
    'visibility',
  ].join(','),
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'uv_index_max',
    'sunrise',
    'sunset',
    'precipitation_probability_max',
  ].join(','),
}

/** Lấy dự báo thời tiết theo tọa độ. Nhiệt độ luôn trả về theo °C. */
export async function fetchForecast({ latitude, longitude }, { signal } = {}) {
  const { data } = await weatherClient.get('/forecast', {
    params: {
      latitude,
      longitude,
      timezone: 'auto',
      forecast_days: FORECAST_DAYS,
      ...FORECAST_FIELDS,
    },
    signal,
  })

  if (!data?.current || !data?.hourly?.time || !data?.daily?.time) {
    throw new Error('Dữ liệu thời tiết không hợp lệ')
  }

  return data
}
