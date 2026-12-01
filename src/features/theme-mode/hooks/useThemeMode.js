import { useCallback, useLayoutEffect } from 'react'
import { useLocalStorage } from '@/shared/hooks/useLocalStorage'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'

const STORAGE_KEY = 'atmos-weather:mode'

// null = chưa chọn, đi theo thiết lập của hệ thống.
const sanitize = (value) => (value === 'light' || value === 'dark' ? value : null)

/** Chế độ sáng / tối, được gán vào <html data-mode="...">. */
export function useThemeMode() {
  const [choice, setChoice] = useLocalStorage(STORAGE_KEY, null, sanitize)
  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const isDark = choice ? choice === 'dark' : systemPrefersDark

  useLayoutEffect(() => {
    document.documentElement.dataset.mode = isDark ? 'dark' : 'light'
  }, [isDark])

  const toggleMode = useCallback(
    () => setChoice(isDark ? 'light' : 'dark'),
    [isDark, setChoice],
  )

  return { isDark, toggleMode }
}
