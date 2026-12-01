import { Navigation2 } from 'lucide-react'
import '../styles/WindCompass.css'

// Bắc, Đông, Nam, Tây theo chiều kim đồng hồ.
const CARDINAL_POINTS = [
  { position: 'north', label: 'B' },
  { position: 'east', label: 'Đ' },
  { position: 'south', label: 'N' },
  { position: 'west', label: 'T' },
]

export default function WindCompass({ degrees }) {
  return (
    <span className="wind-compass" aria-hidden="true">
      {CARDINAL_POINTS.map(({ position, label }) => (
        <span
          key={position}
          className={`wind-compass__point wind-compass__point--${position}`}
        >
          {label}
        </span>
      ))}
      <Navigation2
        className="wind-compass__arrow"
        size={22}
        fill="currentColor"
        style={{ transform: `rotate(${degrees ?? 0}deg)` }}
      />
    </span>
  )
}
