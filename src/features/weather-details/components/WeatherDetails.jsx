import { Cloud, CloudRain, Droplets, Eye, Gauge, Sun } from 'lucide-react'
import { useId, useState } from 'react'
import { formatNumber } from '@/shared/utils/formatNumber'
import { getUvLevel } from '../utils/uv'
import { getCurrentVisibilityKm } from '../utils/visibility'
import DetailCard from './DetailCard'
import DetailsToggle from './DetailsToggle'
import SunTimesCard from './SunTimesCard'
import WindCard from './WindCard'
import '../styles/WeatherDetails.css'

export default function WeatherDetails({ forecast }) {
  const { current, daily } = forecast
  const uvIndex = daily.uv_index_max[0]
  const [isExpanded, setIsExpanded] = useState(false)
  const gridId = useId()

  return (
    <section className="details-section" aria-label="Thông số chi tiết">
      <DetailsToggle
        isExpanded={isExpanded}
        controls={gridId}
        onToggle={() => setIsExpanded((value) => !value)}
      />
      <div id={gridId} className={`details${isExpanded ? ' details--expanded' : ''}`}>
        <DetailCard
          icon={Droplets}
          title="Độ ẩm"
          value={formatNumber(current.relative_humidity_2m)}
          unit="%"
        />
        <WindCard
          speed={current.wind_speed_10m}
          degrees={current.wind_direction_10m}
        />
        <DetailCard
          icon={Sun}
          title="Chỉ số UV"
          value={formatNumber(uvIndex, 1)}
          note={`${getUvLevel(uvIndex)} (cao nhất hôm nay)`}
        />
        <DetailCard
          icon={Eye}
          title="Tầm nhìn xa"
          value={formatNumber(getCurrentVisibilityKm(forecast), 1)}
          unit="km"
        />
        <DetailCard
          icon={Gauge}
          title="Áp suất"
          value={formatNumber(current.surface_pressure)}
          unit="hPa"
        />
        <DetailCard
          icon={Cloud}
          title="Độ che phủ mây"
          value={formatNumber(current.cloud_cover)}
          unit="%"
        />
        <DetailCard
          icon={CloudRain}
          title="Lượng mưa"
          value={formatNumber(current.precipitation, 1)}
          unit="mm"
        />
        <SunTimesCard sunrise={daily.sunrise[0]} sunset={daily.sunset[0]} />
      </div>
    </section>
  )
}
