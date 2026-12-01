import axios from 'axios'

const REQUEST_TIMEOUT_MS = 10000

export class ApiConfigError extends Error {
  constructor(envName) {
    super(`Thiếu biến môi trường ${envName}`)
    this.name = 'ApiConfigError'
  }
}

function createApiClient(baseURL, envName) {
  const client = axios.create({ baseURL, timeout: REQUEST_TIMEOUT_MS })

  // Nếu thiếu baseURL, axios sẽ gọi nhầm vào chính domain của web -> báo lỗi rõ ràng.
  client.interceptors.request.use((config) => {
    if (!baseURL) throw new ApiConfigError(envName)
    return config
  })

  return client
}

export const weatherClient = createApiClient(
  import.meta.env.VITE_WEATHER_API_URL,
  'VITE_WEATHER_API_URL',
)

export const geocodingClient = createApiClient(
  import.meta.env.VITE_GEOCODING_API_URL,
  'VITE_GEOCODING_API_URL',
)

export const reverseGeocodingClient = createApiClient(
  import.meta.env.VITE_REVERSE_GEOCODING_API_URL,
  'VITE_REVERSE_GEOCODING_API_URL',
)
