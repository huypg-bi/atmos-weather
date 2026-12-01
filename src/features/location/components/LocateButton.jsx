import { LocateFixed } from 'lucide-react'
import Spinner from '@/shared/components/Spinner'
import '../styles/LocateButton.css'

export default function LocateButton({ isLocating, onClick }) {
  return (
    <button
      type="button"
      className="locate-button"
      aria-label="Dùng vị trí hiện tại"
      title="Dùng vị trí hiện tại"
      disabled={isLocating}
      onClick={onClick}
    >
      {isLocating ? <Spinner /> : <LocateFixed size={20} />}
    </button>
  )
}
