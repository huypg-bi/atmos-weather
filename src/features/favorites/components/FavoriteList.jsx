import FavoriteChip from './FavoriteChip'
import '../styles/FavoriteList.css'

export default function FavoriteList({ favorites, activeId, onSelect, onRemove }) {
  if (favorites.length === 0) return null

  return (
    <nav aria-label="Thành phố yêu thích">
      <ul className="favorites__list">
        {favorites.map((city) => (
          <FavoriteChip
            key={city.id}
            city={city}
            isActive={city.id === activeId}
            onSelect={() => onSelect(city)}
            onRemove={() => onRemove(city)}
          />
        ))}
      </ul>
    </nav>
  )
}
