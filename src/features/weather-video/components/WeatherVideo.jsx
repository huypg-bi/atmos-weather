import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { useHolidayVideo } from '../hooks/useHolidayVideo'
import { getWeatherVideo } from '../utils/getWeatherVideo'
import { VIDEO_SOURCES } from '../utils/videoSources'
import '../styles/WeatherVideo.css'

export default function WeatherVideo({ forecast }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const holidayVideo = useHolidayVideo()
  // Ngày lễ được ưu tiên hơn mọi điều kiện thời tiết.
  const name = holidayVideo ?? getWeatherVideo(forecast)
  // Giảm chuyển động: chỉ hiện một khung hình tĩnh.
  const src = reduceMotion ? `${VIDEO_SOURCES[name]}#t=0.1` : VIDEO_SOURCES[name]

  return (
    <video
      // key để trình duyệt nạp lại khi đổi video hoặc đổi thiết lập chuyển động
      key={src}
      className="weather-video"
      data-video={name}
      src={src}
      autoPlay={!reduceMotion}
      muted
      // Luôn tắt tiếng, kể cả khi người xem bật lại từ menu chuột phải của trình duyệt.
      onVolumeChange={(event) => {
        event.currentTarget.muted = true
      }}
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
    />
  )
}
