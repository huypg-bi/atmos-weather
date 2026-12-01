import Spinner from '@/shared/components/Spinner'
import ForecastGrid from './ForecastGrid'
import '../styles/LoadingState.css'

const skeleton = (name) => <div className={`skeleton skeleton--${name}`} />

export default function LoadingState({ message }) {
  return (
    <div className="loading" role="status">
      <p className="loading__message">
        <Spinner />
        {message}
      </p>
      <ForecastGrid
        aria-hidden="true"
        current={skeleton('current')}
        hourly={skeleton('hourly')}
        daily={skeleton('daily')}
        details={skeleton('details')}
      />
    </div>
  )
}
