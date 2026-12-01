import cloud from '@/assets/icons/cloud.png'
import cloudSnow from '@/assets/icons/cloud_snow.png'
import fog from '@/assets/icons/fog.png'
import night from '@/assets/icons/night.png'
import nightCloud from '@/assets/icons/night_cloud.png'
import rain from '@/assets/icons/rain.png'
import rainThunder from '@/assets/icons/rain_thunder.png'
import snow from '@/assets/icons/snow.png'
import sunny from '@/assets/icons/sunny.png'
import sunnyCloud from '@/assets/icons/sunny_cloud.png'

// Loại thời tiết -> ảnh ban ngày / ban đêm (không có `night` thì dùng chung).
const WEATHER_ICONS = {
  clear: { day: sunny, night },
  partly: { day: sunnyCloud, night: nightCloud },
  cloudy: { day: cloud },
  fog: { day: fog },
  drizzle: { day: rain },
  rain: { day: rain },
  showers: { day: rain },
  sleet: { day: cloudSnow },
  snow: { day: snow },
  thunder: { day: rainThunder },
}

export function getWeatherIconSource(type, isDay) {
  const { day, night: nightSource = day } = WEATHER_ICONS[type] ?? WEATHER_ICONS.cloudy
  return isDay ? day : nightSource
}
