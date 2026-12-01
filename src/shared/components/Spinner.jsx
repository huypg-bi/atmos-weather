import { LoaderCircle } from 'lucide-react'
import '@/shared/styles/Spinner.css'

export default function Spinner({ size = 20 }) {
  return <LoaderCircle className="spinner" size={size} />
}
