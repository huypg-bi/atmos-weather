import { toLunarDate } from './lunarCalendar'

const VIETNAM_OFFSET_MS = 7 * 60 * 60 * 1000
const LUNAR_NEW_YEAR_END_HOUR = 9

/** Ngày giờ tại Việt Nam, không phụ thuộc múi giờ của thiết bị. */
function toVietnamTime(date) {
  const shifted = new Date(date.getTime() + VIETNAM_OFFSET_MS)

  return {
    day: shifted.getUTCDate(),
    month: shifted.getUTCMonth() + 1,
    year: shifted.getUTCFullYear(),
    hour: shifted.getUTCHours(),
  }
}

/**
 * Tên video ngày lễ theo giờ Việt Nam, hoặc null nếu không phải dịp lễ:
 * - Tết: từ giao thừa (0h mùng 1 âm lịch) đến trước 9h sáng mùng 1.
 * - Trung thu: cả ngày 15/8 âm lịch (không tính tháng 8 nhuận).
 * - Noel: cả ngày 25/12 dương lịch.
 */
export function getHolidayVideo(date) {
  const { day, month, year, hour } = toVietnamTime(date)
  if (day === 25 && month === 12) return 'noel'

  const lunar = toLunarDate(day, month, year)
  if (lunar.isLeapMonth) return null
  if (lunar.month === 1 && lunar.day === 1 && hour < LUNAR_NEW_YEAR_END_HOUR) {
    return 'lunar_new_year'
  }
  if (lunar.month === 8 && lunar.day === 15) return 'mid_autumn'
  return null
}
