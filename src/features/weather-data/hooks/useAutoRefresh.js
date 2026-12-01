import { useEffect } from 'react'

// Open-Meteo cập nhật số liệu hiện tại mỗi 15 phút.
const REFRESH_INTERVAL_MS = 15 * 60 * 1000
// Chờ thêm một chút sau mỗi mốc để chắc chắn đã có số liệu mới.
const REFRESH_DELAY_MS = 15 * 1000
const RETRY_DELAY_MS = 60 * 1000

/** Lần cập nhật kế tiếp: ngay sau mốc :00, :15, :30 hoặc :45. */
function getNextRefreshAt(now) {
  const passed = Math.floor((now - REFRESH_DELAY_MS) / REFRESH_INTERVAL_MS)
  return (passed + 1) * REFRESH_INTERVAL_MS + REFRESH_DELAY_MS
}

/**
 * Chạy `task(signal)` theo chu kỳ, truyền null để tạm dừng.
 * Tab đang ẩn thì không gọi; mở lại mà đã quá hạn thì cập nhật ngay.
 * Nếu lỗi (ví dụ mất mạng) sẽ thử lại sau 1 phút.
 */
export function useAutoRefresh(task) {
  useEffect(() => {
    if (!task) return undefined

    const controller = new AbortController()
    let dueAt = getNextRefreshAt(Date.now())
    let isRunning = false
    let timer

    async function refreshIfDue() {
      clearTimeout(timer)
      if (isRunning || document.hidden) return

      if (Date.now() >= dueAt) {
        isRunning = true
        try {
          await task(controller.signal)
          dueAt = getNextRefreshAt(Date.now())
        } catch {
          dueAt = Date.now() + RETRY_DELAY_MS
        }
        isRunning = false
      }

      if (!controller.signal.aborted) {
        timer = setTimeout(refreshIfDue, dueAt - Date.now())
      }
    }

    refreshIfDue()
    document.addEventListener('visibilitychange', refreshIfDue)

    return () => {
      controller.abort()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refreshIfDue)
    }
  }, [task])
}
