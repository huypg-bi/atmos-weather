// Đổi dương lịch sang âm lịch Việt Nam, theo thuật toán của Hồ Ngọc Đức.
// Không dùng lịch 'chinese' của Intl vì lịch đó tính theo giờ Trung Quốc,
// có năm lệch ngày so với lịch Việt Nam (ví dụ Tết 2030).

const TIME_ZONE = 7
const SYNODIC_MONTH = 29.530588853
const FIRST_NEW_MOON = 2415021.076998695
const RAD = Math.PI / 180

/** Số ngày Julius của một ngày dương lịch. */
function toJulianDay(day, month, year) {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3

  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  )
}

/** Ngày Julius của kỳ trăng non (mùng 1 âm lịch) thứ k tính từ đầu năm 1900. */
function getNewMoonDay(k) {
  const t = k / 1236.85
  const t2 = t * t
  const t3 = t2 * t
  const mean =
    2415020.75933 +
    29.53058868 * k +
    0.0001178 * t2 -
    0.000000155 * t3 +
    0.00033 * Math.sin((166.56 + 132.87 * t - 0.009173 * t2) * RAD)

  const sun = (359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3) * RAD
  const moon = (306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3) * RAD
  const node = (21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3) * RAD

  const correction =
    (0.1734 - 0.000393 * t) * Math.sin(sun) +
    0.0021 * Math.sin(2 * sun) -
    0.4068 * Math.sin(moon) +
    0.0161 * Math.sin(2 * moon) -
    0.0004 * Math.sin(3 * moon) +
    0.0104 * Math.sin(2 * node) -
    0.0051 * Math.sin(sun + moon) -
    0.0074 * Math.sin(sun - moon) +
    0.0004 * Math.sin(2 * node + sun) -
    0.0004 * Math.sin(2 * node - sun) -
    0.0006 * Math.sin(2 * node + moon) +
    0.001 * Math.sin(2 * node - moon) +
    0.0005 * Math.sin(2 * moon + sun)

  const deltaT =
    t < -11
      ? 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3
      : -0.000278 + 0.000265 * t + 0.000262 * t2

  return Math.floor(mean + correction - deltaT + 0.5 + TIME_ZONE / 24)
}

/** Vị trí mặt trời (0-11, mỗi nấc 30°) lúc 0h của ngày Julius. */
function getSunSector(julianDay) {
  const t = (julianDay - 2451545.5 - TIME_ZONE / 24) / 36525
  const t2 = t * t
  const anomaly =
    (357.5291 + 35999.0503 * t - 0.0001559 * t2 - 0.00000048 * t * t2) * RAD
  const meanLongitude = 280.46645 + 36000.76983 * t + 0.0003032 * t2
  const center =
    (1.9146 - 0.004817 * t - 0.000014 * t2) * Math.sin(anomaly) +
    (0.019993 - 0.000101 * t) * Math.sin(2 * anomaly) +
    0.00029 * Math.sin(3 * anomaly)
  const degrees = (((meanLongitude + center) % 360) + 360) % 360

  return Math.floor(degrees / 30)
}

/** Ngày bắt đầu tháng 11 âm lịch (tháng chứa Đông chí) của một năm. */
function getLunarMonth11(year) {
  const k = Math.floor((toJulianDay(31, 12, year) - 2415021) / SYNODIC_MONTH)
  const newMoon = getNewMoonDay(k)
  return getSunSector(newMoon) >= 9 ? getNewMoonDay(k - 1) : newMoon
}

/** Tháng nhuận đứng thứ mấy sau tháng 11 âm lịch bắt đầu ngày `month11`. */
function getLeapMonthOffset(month11) {
  const k = Math.floor((month11 - FIRST_NEW_MOON) / SYNODIC_MONTH + 0.5)
  let offset = 1
  let sector = getSunSector(getNewMoonDay(k + offset))
  let previous

  do {
    previous = sector
    offset += 1
    sector = getSunSector(getNewMoonDay(k + offset))
  } while (sector !== previous && offset < 14)

  return offset - 1
}

/** (17, 2, 2026) -> { day: 1, month: 1, isLeapMonth: false } */
export function toLunarDate(day, month, year) {
  const julianDay = toJulianDay(day, month, year)
  const k = Math.floor((julianDay - FIRST_NEW_MOON) / SYNODIC_MONTH)
  let monthStart = getNewMoonDay(k + 1)
  if (monthStart > julianDay) monthStart = getNewMoonDay(k)

  let previousMonth11 = getLunarMonth11(year)
  let nextMonth11 = previousMonth11
  if (previousMonth11 >= monthStart) {
    previousMonth11 = getLunarMonth11(year - 1)
  } else {
    nextMonth11 = getLunarMonth11(year + 1)
  }

  const monthsSince11 = Math.floor((monthStart - previousMonth11) / 29)
  let lunarMonth = monthsSince11 + 11
  let isLeapMonth = false

  // Hai tháng 11 cách nhau hơn 365 ngày: năm âm lịch này có tháng nhuận.
  if (nextMonth11 - previousMonth11 > 365) {
    const leapOffset = getLeapMonthOffset(previousMonth11)
    if (monthsSince11 >= leapOffset) {
      lunarMonth = monthsSince11 + 10
      isLeapMonth = monthsSince11 === leapOffset
    }
  }

  return {
    day: julianDay - monthStart + 1,
    month: lunarMonth > 12 ? lunarMonth - 12 : lunarMonth,
    isLeapMonth,
  }
}
