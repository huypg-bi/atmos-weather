import { useCallback } from 'react'
import { isValidLocation } from '@/shared/utils/location'
import { useLocalStorage } from '@/shared/hooks/useLocalStorage'

const STORAGE_KEY = 'atmos-weather:favorites'

const sanitize = (value) => (Array.isArray(value) ? value.filter(isValidLocation) : [])

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEY, [], sanitize)

  const isFavorite = useCallback(
    (id) => favorites.some((city) => city.id === id),
    [favorites],
  )

  const toggleFavorite = useCallback(
    (location) => {
      setFavorites((list) =>
        list.some((city) => city.id === location.id)
          ? list.filter((city) => city.id !== location.id)
          : [...list, location],
      )
    },
    [setFavorites],
  )

  return { favorites, isFavorite, toggleFavorite }
}
