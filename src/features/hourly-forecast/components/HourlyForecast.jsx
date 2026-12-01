import { getNext24Hours } from '../utils/getNext24Hours'
import { getTemperatureChart } from '../utils/getTemperatureChart'
import HourlyItem from './HourlyItem'
import TemperatureLine from './TemperatureLine'
import '../styles/HourlyForecast.css'

export default function HourlyForecast({ forecast, unit }) {
  const hours = getNext24Hours(forecast)
  const chart = getTemperatureChart(hours.map((hour) => hour.temperature))

  return (
    <section className="hourly">
      <h2 className="sr-only">Dự báo 24 giờ tới</h2>

      <div
        className="hourly__scroller"
        role="group"
        tabIndex={0}
        aria-label="Dự báo theo giờ, cuộn ngang"
      >
        <div className="hourly__track">
          <TemperatureLine chart={chart} />
          <ul className="hourly__list">
            {hours.map((hour, index) => (
              <HourlyItem
                key={hour.time}
                hour={hour}
                point={chart.points[index]}
                unit={unit}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
