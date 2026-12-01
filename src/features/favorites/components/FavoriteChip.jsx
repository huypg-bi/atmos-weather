import { X } from 'lucide-react'
import { getLocationSubtitle } from '@/shared/utils/location'
import '../styles/FavoriteChip.css'

export default function FavoriteChip({ city, isActive, onSelect, onRemove }) {
  return (
    <li className={`favorite-chip${isActive ? ' favorite-chip--active' : ''}`}>
      <button
        type="button"
        className="favorite-chip__select"
        title={getLocationSubtitle(city)}
        aria-current={isActive ? 'true' : undefined}
        onClick={onSelect}
      >
        {city.name}
      </button>
      <button
        type="button"
        className="favorite-chip__remove"
        aria-label={`Xóa ${city.name} khỏi danh sách yêu thích`}
        onClick={onRemove}
      >
        <X size={14} />
      </button>
    </li>
  )
}
