/** Vị trí của giờ hiện tại (theo giờ của thành phố) trong mảng hourly.time. */
export function findCurrentHourIndex(hourlyTimes, currentTime) {
  const currentHour = currentTime.slice(0, 13) // "YYYY-MM-DDTHH"
  const index = hourlyTimes.findIndex((time) => time.startsWith(currentHour))
  return Math.max(index, 0)
}
