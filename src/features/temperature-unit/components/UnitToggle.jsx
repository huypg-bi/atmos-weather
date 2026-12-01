import '../styles/UnitToggle.css'

const UNITS = ['C', 'F']

export default function UnitToggle({ unit, onChange }) {
  return (
    <div className="unit-toggle" role="group" aria-label="Đơn vị nhiệt độ">
      {UNITS.map((option) => (
        <button
          key={option}
          type="button"
          className="unit-toggle__button"
          aria-pressed={unit === option}
          onClick={() => onChange(option)}
        >
          °{option}
        </button>
      ))}
    </div>
  )
}
