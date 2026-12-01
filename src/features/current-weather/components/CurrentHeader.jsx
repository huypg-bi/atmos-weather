import { formatFullDateTime } from '@/shared/utils/formatDate'
import { getLocationSubtitle } from '@/shared/utils/location'
import '../styles/CurrentHeader.css'

/** `action` là nút đặt ở góc phải, ví dụ nút lưu yêu thích. */
export default function CurrentHeader({ location, time, action }) {
  const subtitle = getLocationSubtitle(location)

  return (
    <header className="current-header">
      {location.isCurrent && location.isNamed && (
        <p className="current-header__caption">Vị trí của bạn</p>
      )}
      <h2 className="current-header__city">{location.name}</h2>
      {subtitle && <p className="current-header__meta">{subtitle}</p>}
      <p className="current-header__meta">{formatFullDateTime(time)}</p>
      {action && <div className="current-header__action">{action}</div>}
    </header>
  )
}
