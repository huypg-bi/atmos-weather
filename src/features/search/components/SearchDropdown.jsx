import SearchResultItem from './SearchResultItem'
import '../styles/SearchDropdown.css'

export default function SearchDropdown({
  listId,
  query,
  status,
  cities,
  error,
  activeIndex,
  getOptionId,
  onHover,
  onSelect,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    // Safari không focus nút khi bấm: chặn mousedown để danh sách không đóng trước khi click.
    <div className="search-dropdown" onMouseDown={(event) => event.preventDefault()}>
      {status === 'loading' && <p className="search-dropdown__message">Đang tìm kiếm...</p>}
      {status === 'error' && (
        <p className="search-dropdown__message search-dropdown__message--error" role="alert">
          {error}
        </p>
      )}
      {status === 'success' && cities.length === 0 && (
        <p className="search-dropdown__message" role="status">
          Không tìm thấy địa điểm “{query.trim()}”. Hãy thử tên khác.
        </p>
      )}

      <ul id={listId} role="listbox">
        {cities.map((city, index) => (
          <SearchResultItem
            key={`${city.id}-${index}`}
            optionId={getOptionId(index)}
            city={city}
            isActive={index === activeIndex}
            isSaved={isFavorite(city.id)}
            onHover={() => onHover(index)}
            onSelect={() => onSelect(city)}
            onToggleFavorite={() => onToggleFavorite(city)}
          />
        ))}
      </ul>
    </div>
  )
}
