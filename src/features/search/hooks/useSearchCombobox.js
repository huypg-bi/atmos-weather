import { useId, useState } from 'react'
import { MIN_QUERY_LENGTH } from '../constants'
import { useCitySearch } from './useCitySearch'

/** Trạng thái và thao tác bàn phím của ô tìm kiếm có danh sách gợi ý. */
export function useSearchCombobox(onSelect) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const { status, cities, error } = useCitySearch(query)
  const listId = useId()

  const showDropdown = isOpen && query.trim().length >= MIN_QUERY_LENGTH
  const hasOptions = showDropdown && cities.length > 0
  const getOptionId = (index) => `${listId}-${index}`

  const open = () => setIsOpen(true)
  const clear = () => setQuery('')

  const changeQuery = (value) => {
    setQuery(value)
    setActiveIndex(0)
    setIsOpen(true)
  }

  const selectCity = (city) => {
    onSelect(city)
    setQuery('')
    setIsOpen(false)
    document.activeElement?.blur()
  }

  const handleKeyDown = (event) => {
    // Bỏ qua phím đang dùng cho bộ gõ tiếng Việt.
    if (event.nativeEvent.isComposing) return

    if (event.key === 'Escape') {
      setIsOpen(false)
      return
    }
    if (!hasOptions) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((index) => (index + step + cities.length) % cities.length)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (hasOptions) selectCity(cities[activeIndex] ?? cities[0])
    else open()
  }

  // Chỉ đóng khi focus rời hẳn khỏi ô tìm kiếm và danh sách gợi ý.
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  return {
    query,
    status,
    cities,
    error,
    listId,
    activeIndex,
    showDropdown,
    hasOptions,
    getOptionId,
    open,
    clear,
    changeQuery,
    selectCity,
    setActiveIndex,
    handleKeyDown,
    handleSubmit,
    handleBlur,
  }
}
