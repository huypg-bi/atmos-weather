import { Star } from 'lucide-react'
import '../styles/FavoriteButton.css'

export default function FavoriteButton({ isActive, onClick }) {
  const label = isActive ? 'Bỏ lưu thành phố' : 'Lưu vào yêu thích'

  return (
    <button
      type="button"
      className={`favorite-button${isActive ? ' favorite-button--active' : ''}`}
      aria-pressed={isActive}
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Star size={22} fill={isActive ? 'currentColor' : 'none'} />
    </button>
  )
}
