import { useCallback, useSyncExternalStore } from 'react'

/** Theo dõi một media query, tự cập nhật khi thiết lập của hệ thống đổi. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}
