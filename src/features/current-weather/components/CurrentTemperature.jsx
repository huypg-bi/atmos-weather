import { formatTemperature } from '@/shared/utils/formatTemperature'
import '../styles/CurrentTemperature.css'

export default function CurrentTemperature({ temperature, unit }) {
  return (
    <p className="current-temperature">
      {formatTemperature(temperature, unit)}
      <span className="current-temperature__unit">{unit}</span>
    </p>
  )
}
