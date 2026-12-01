import { useCallback, useEffect, useRef, useState } from 'react'
import { DEFAULT_LOCATION } from '../utils/defaultLocations'
import { requestPosition } from '../utils/requestPosition'

// `timeout` của trình duyệt không tính thời gian chờ người dùng bấm cho phép.
const PERMISSION_WAIT_MS = 10000

/**
 * Quản lý địa điểm đang xem: tự định vị khi mở web, mặc định TP. Hồ Chí Minh
 * nếu bị từ chối/lỗi, và cho phép người dùng chọn địa điểm khác.
 */
export function useCurrentLocation() {
  const [location, setLocation] = useState(null)
  const [isLocating, setIsLocating] = useState(true)
  const [hasFailed, setHasFailed] = useState(false)
  // Mỗi lần chọn địa điểm / định vị lại sẽ tăng số này để bỏ qua kết quả cũ.
  const requestIdRef = useRef(0)
  const waitTimerRef = useRef(null)

  const cancelPending = useCallback(() => {
    requestIdRef.current += 1
    clearTimeout(waitTimerRef.current)
  }, [])

  const locate = useCallback(() => {
    cancelPending()
    const requestId = requestIdRef.current
    const isStale = () => requestId !== requestIdRef.current

    const fallBack = () => {
      if (isStale()) return
      clearTimeout(waitTimerRef.current)
      // Giữ địa điểm đang xem (nếu có), chỉ dùng mặc định khi chưa có gì.
      setLocation((previous) => previous ?? DEFAULT_LOCATION)
      setHasFailed(true)
      setIsLocating(false)
    }

    // Nếu người dùng cho phép sau thời gian chờ, kết quả vẫn được áp dụng.
    waitTimerRef.current = setTimeout(fallBack, PERMISSION_WAIT_MS)

    requestPosition((position) => {
      if (isStale()) return
      clearTimeout(waitTimerRef.current)
      setLocation(position)
      setHasFailed(false)
      setIsLocating(false)
    }, fallBack)
  }, [cancelPending])

  useEffect(() => {
    locate()
    return cancelPending
  }, [locate, cancelPending])

  const selectLocation = useCallback(
    (nextLocation) => {
      cancelPending()
      setLocation(nextLocation)
      setHasFailed(false)
      setIsLocating(false)
    },
    [cancelPending],
  )

  const locateMe = useCallback(() => {
    setIsLocating(true)
    setHasFailed(false)
    locate()
  }, [locate])

  let notice = ''
  if (hasFailed) {
    notice =
      location?.id === DEFAULT_LOCATION.id
        ? `Không lấy được vị trí của bạn, đang hiển thị ${DEFAULT_LOCATION.name}.`
        : 'Không lấy được vị trí của bạn. Hãy kiểm tra quyền truy cập vị trí.'
  }

  return { location, notice, isLocating, selectLocation, locateMe }
}
