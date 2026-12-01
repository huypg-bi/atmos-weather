import { Search, X } from 'lucide-react'
import '../styles/SearchInput.css'

export default function SearchInput({
  value,
  listId,
  isExpanded,
  activeOptionId,
  onChange,
  onClear,
  onFocus,
  onKeyDown,
}) {
  return (
    <div className="search-input">
      <Search className="search-input__icon" size={20} />
      <input
        className="search-input__control"
        type="text"
        role="combobox"
        aria-label="Tìm kiếm thành phố"
        aria-expanded={isExpanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        placeholder="Tìm thành phố..."
        autoComplete="off"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />
      {value && (
        <button
          type="button"
          className="search-input__clear"
          aria-label="Xóa từ khóa"
          onClick={onClear}
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
