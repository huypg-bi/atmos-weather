import '../styles/ForecastGrid.css'

/** Thứ tự bốn khối thời tiết, dùng cho cả dữ liệu thật và khung tải. */
export default function ForecastGrid({
  current,
  hourly,
  daily,
  details,
  className = '',
  ...props
}) {
  return (
    <div className={`forecast-grid ${className}`.trim()} {...props}>
      <div>{current}</div>
      <div>{hourly}</div>
      <div>{daily}</div>
      <div>{details}</div>
    </div>
  )
}
