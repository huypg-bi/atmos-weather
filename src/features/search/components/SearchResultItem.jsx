import { Star } from 'lucide-react'
import { getLocationSubtitle } from '@/shared/utils/location'
import '../styles/SearchResultItem.css'

export default function SearchResultItem({
  optionId,
  city,
  isActive,
  isSaved,
  onHover,
  onSelect,
  onToggleFavorite,
}) {
  return (
    <li className="search-result" role="presentation">
      <button
        type="button"
        id={optionId}
        role="option"
        aria-selected={isActive}
        className="search-result__option"
        onMouseEnter={onHover}
        onClick={onSelect}
      >
        <span className="search-result__name">{city.name}</span>
        <span className="search-result__region">{getLocationSubtitle(city)}</span>
      </button>
      <button
        type="button"
        className={`search-result__star${isSaved ? ' search-result__star--active' : ''}`}
        aria-pressed={isSaved}
        aria-label={`${isSaved ? 'Bỏ lưu' : 'Lưu'} ${city.name}`}
        onClick={onToggleFavorite}
      >
        <Star size={20} fill={isSaved ? 'currentColor' : 'none'} />
      </button>
    </li>
  )
}
