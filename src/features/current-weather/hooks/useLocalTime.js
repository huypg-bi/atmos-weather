import { useCallback, useSyncExternalStore } from 'react'

function subscribe(onChange) {
  const timer = setInterval(onChange, 1000)
  return () => clearInterval(timer)
}

/**
 * Giờ hiện tại của thành phố, dạng "YYYY-MM-DDTHH:mm" giống Open-Meteo.
 * Chỉ render lại khi sang phút mới.
 */
export function useLocalTime(utcOffsetSeconds) {
  const getSnapshot = useCallback(
    () => new Date(Date.now() + utcOffsetSeconds * 1000).toISOString().slice(0, 16),
    [utcOffsetSeconds],
  )

  return useSyncExternalStore(subscribe, getSnapshot)
}
