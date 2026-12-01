import { ChevronDown, ChevronUp } from 'lucide-react'
import '../styles/DetailsToggle.css'

/** Nút mở / thu gọn các thẻ thông số, chỉ hiện trên mobile. */
export default function DetailsToggle({ isExpanded, controls, onToggle }) {
  const Chevron = isExpanded ? ChevronUp : ChevronDown

  return (
    <button
      type="button"
      className="details-toggle"
      aria-expanded={isExpanded}
      aria-controls={controls}
      onClick={onToggle}
    >
      {isExpanded ? 'Thu gọn' : 'Xem thêm'}
      <Chevron size={18} />
    </button>
  )
}
