import { Wind } from 'lucide-react'
import { formatNumber } from '@/shared/utils/formatNumber'
import { getWindDirectionName } from '../utils/wind'
import DetailCard from './DetailCard'
import WindCompass from './WindCompass'

export default function WindCard({ speed, degrees }) {
  return (
    <DetailCard
      className="detail--wind"
      icon={Wind}
      title="Gió"
      value={formatNumber(speed, 1)}
      unit="km/h"
      note={`Từ hướng ${getWindDirectionName(degrees)} (${formatNumber(degrees)}°)`}
    >
      <WindCompass degrees={degrees} />
    </DetailCard>
  )
}
