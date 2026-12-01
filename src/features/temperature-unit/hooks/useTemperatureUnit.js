import { useLocalStorage } from '@/shared/hooks/useLocalStorage'

const STORAGE_KEY = 'atmos-weather:unit'

const sanitize = (value) => (value === 'F' ? 'F' : 'C')

export function useTemperatureUnit() {
  return useLocalStorage(STORAGE_KEY, 'C', sanitize)
}
