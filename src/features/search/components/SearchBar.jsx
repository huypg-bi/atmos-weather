import { useSearchCombobox } from '../hooks/useSearchCombobox'
import SearchDropdown from './SearchDropdown'
import SearchInput from './SearchInput'
import '../styles/SearchBar.css'

export default function SearchBar({ onSelect, isFavorite, onToggleFavorite }) {
  const search = useSearchCombobox(onSelect)

  return (
    <form
      className="search"
      role="search"
      onSubmit={search.handleSubmit}
      onBlur={search.handleBlur}
    >
      <SearchInput
        value={search.query}
        listId={search.listId}
        isExpanded={search.hasOptions}
        activeOptionId={
          search.hasOptions ? search.getOptionId(search.activeIndex) : undefined
        }
        onChange={search.changeQuery}
        onClear={search.clear}
        onFocus={search.open}
        onKeyDown={search.handleKeyDown}
      />

      {search.showDropdown && (
        <SearchDropdown
          listId={search.listId}
          query={search.query}
          status={search.status}
          cities={search.cities}
          error={search.error}
          activeIndex={search.activeIndex}
          getOptionId={search.getOptionId}
          onHover={search.setActiveIndex}
          onSelect={search.selectCity}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </form>
  )
}
