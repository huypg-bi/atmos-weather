// Mã thời tiết WMO -> mô tả tiếng Việt và loại icon.
const WEATHER_CODES = {
  0: { label: 'Trời quang', icon: 'clear' },
  1: { label: 'Ít mây', icon: 'partly' },
  2: { label: 'Mây rải rác', icon: 'partly' },
  3: { label: 'Nhiều mây', icon: 'cloudy' },
  45: { label: 'Sương mù', icon: 'fog' },
  48: { label: 'Sương mù đóng băng', icon: 'fog' },
  51: { label: 'Mưa phùn nhẹ', icon: 'drizzle' },
  53: { label: 'Mưa phùn', icon: 'drizzle' },
  55: { label: 'Mưa phùn dày hạt', icon: 'drizzle' },
  56: { label: 'Mưa phùn băng giá nhẹ', icon: 'sleet' },
  57: { label: 'Mưa phùn băng giá dày', icon: 'sleet' },
  61: { label: 'Mưa nhỏ', icon: 'rain' },
  63: { label: 'Mưa vừa', icon: 'rain' },
  65: { label: 'Mưa to', icon: 'rain' },
  66: { label: 'Mưa băng giá nhẹ', icon: 'sleet' },
  67: { label: 'Mưa băng giá to', icon: 'sleet' },
  71: { label: 'Tuyết rơi nhẹ', icon: 'snow' },
  73: { label: 'Tuyết rơi vừa', icon: 'snow' },
  75: { label: 'Tuyết rơi dày', icon: 'snow' },
  77: { label: 'Hạt tuyết', icon: 'snow' },
  80: { label: 'Mưa rào nhẹ', icon: 'showers' },
  81: { label: 'Mưa rào', icon: 'showers' },
  82: { label: 'Mưa rào dữ dội', icon: 'showers' },
  85: { label: 'Mưa tuyết nhẹ', icon: 'snow' },
  86: { label: 'Mưa tuyết dày', icon: 'snow' },
  95: { label: 'Dông', icon: 'thunder' },
  96: { label: 'Dông kèm mưa đá nhẹ', icon: 'thunder' },
  97: { label: 'Dông mạnh', icon: 'thunder' },
  98: { label: 'Dông kèm bụi cát', icon: 'thunder' },
  99: { label: 'Dông kèm mưa đá lớn', icon: 'thunder' },
}

const UNKNOWN_WEATHER = { label: 'Không xác định', icon: 'cloudy' }

/** Mô tả và loại icon của mã WMO. Icon ngày/đêm do component WeatherIcon quyết định. */
export function getWeatherInfo(code) {
  return WEATHER_CODES[code] ?? UNKNOWN_WEATHER
}
