import { Sunrise } from 'lucide-react'
import { formatTime } from '@/shared/utils/formatDate'
import DetailCard from './DetailCard'
import '../styles/SunTimesCard.css'

export default function SunTimesCard({ sunrise, sunset }) {
  return (
    <DetailCard icon={Sunrise} title="Mặt trời">
      <dl className="sun-times">
        <div className="sun-times__row">
          <dt>Mọc</dt>
          <dd>{formatTime(sunrise)}</dd>
        </div>
        <div className="sun-times__row">
          <dt>Lặn</dt>
          <dd>{formatTime(sunset)}</dd>
        </div>
      </dl>
    </DetailCard>
  )
}
