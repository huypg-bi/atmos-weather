import { Navigation2 } from 'lucide-react'
import '../styles/WindCompass.css'

export default function WindCompass({ degrees }) {
  return (
    <span className="wind-compass" aria-hidden="true">
      <span className="wind-compass__north">B</span>
      <Navigation2
        className="wind-compass__arrow"
        size={22}
        fill="currentColor"
        style={{ transform: `rotate(${degrees ?? 0}deg)` }}
      />
    </span>
  )
}
