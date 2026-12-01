import DailyItem from './DailyItem'
import '../styles/DailyForecast.css'

export default function DailyForecast({ forecast, unit }) {
  const { daily } = forecast
  // Phần tử đầu là hôm nay (đã có ở thẻ hiện tại) nên chỉ hiện các ngày tới.
  const upcomingDates = daily.time.slice(1)

  return (
    <section className="card daily">
      <h2 className="sr-only">Dự báo {upcomingDates.length} ngày tới</h2>

      <ul>
        {upcomingDates.map((date, offset) => {
          const index = offset + 1

          return (
            <DailyItem
              key={date}
              date={date}
              weatherCode={daily.weather_code[index]}
              min={daily.temperature_2m_min[index]}
              max={daily.temperature_2m_max[index]}
              unit={unit}
            />
          )
        })}
      </ul>
    </section>
  )
}
