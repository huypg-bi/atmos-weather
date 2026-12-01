import { useEffect, useState } from 'react'

/** useState được đồng bộ với localStorage; `sanitize` loại bỏ dữ liệu hỏng. */
export function useLocalStorage(key, initialValue, sanitize) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : sanitize(JSON.parse(stored))
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Trình duyệt chặn hoặc đầy bộ nhớ: vẫn dùng được trong phiên hiện tại.
    }
  }, [key, value])

  return [value, setValue]
}
