import { useSyncExternalStore } from 'react'
import { getHolidayVideo } from '../utils/getHolidayVideo'

const CHECK_INTERVAL_MS = 30 * 1000

function subscribe(onChange) {
  const timer = setInterval(onChange, CHECK_INTERVAL_MS)
  return () => clearInterval(timer)
}

const getSnapshot = () => getHolidayVideo(new Date())

/** Video ngày lễ hiện tại, tự đổi khi đang mở trang mà bước qua mốc giờ lễ. */
export function useHolidayVideo() {
  return useSyncExternalStore(subscribe, getSnapshot)
}
