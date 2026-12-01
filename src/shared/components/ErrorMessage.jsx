import { RotateCw } from 'lucide-react'
import '@/shared/styles/ErrorMessage.css'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="card error" role="alert">
      <p className="error__message">{message}</p>
      <button type="button" className="error__retry" onClick={onRetry}>
        <RotateCw size={16} />
        Thử lại
      </button>
    </div>
  )
}
