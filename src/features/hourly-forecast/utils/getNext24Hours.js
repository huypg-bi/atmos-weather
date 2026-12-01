import { findCurrentHourIndex } from '@/shared/utils/findCurrentHourIndex'

const HOURS_TO_SHOW = 24

function isDaytime(time, daily) {
  const dayIndex = daily.time.indexOf(time.slice(0, 10))
  if (dayIndex === -1) return true
  // Chuỗi ISO cùng định dạng nên so sánh trực tiếp được.
  return time >= daily.sunrise[dayIndex] && time < daily.sunset[dayIndex]
}

/** 24 giờ liên tiếp, bắt đầu từ giờ hiện tại. */
export function getNext24Hours({ current, hourly, daily }) {
  const start = findCurrentHourIndex(hourly.time, current.time)

  return hourly.time.slice(start, start + HOURS_TO_SHOW).map((time, offset) => {
    const index = start + offset
    const isNow = offset === 0

    return {
      time,
      isNow,
      // Ô "Bây giờ" dùng số liệu hiện tại để khớp với thẻ thời tiết chính.
      temperature: isNow ? current.temperature_2m : hourly.temperature_2m[index],
      weatherCode: isNow ? current.weather_code : hourly.weather_code[index],
      isDay: isNow ? current.is_day === 1 : isDaytime(time, daily),
      precipitationProbability: hourly.precipitation_probability[index],
    }
  })
}
