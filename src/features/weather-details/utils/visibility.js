import { findCurrentHourIndex } from '@/shared/utils/findCurrentHourIndex'

/** Tầm nhìn tại giờ hiện tại, đổi từ mét sang km. */
export function getCurrentVisibilityKm({ current, hourly }) {
  const meters = hourly.visibility[findCurrentHourIndex(hourly.time, current.time)]
  return meters == null ? null : meters / 1000
}
