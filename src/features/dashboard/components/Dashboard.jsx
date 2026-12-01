import { CurrentWeather } from '@/features/current-weather'
import { DailyForecast } from '@/features/daily-forecast'
import { FavoriteButton, FavoriteList, useFavorites } from '@/features/favorites'
import { HourlyForecast } from '@/features/hourly-forecast'
import {
  LocateButton,
  LocationNotice,
  useCurrentLocation,
  useNamedLocation,
} from '@/features/location'
import { SearchBar } from '@/features/search'
import { UnitToggle, useTemperatureUnit } from '@/features/temperature-unit'
import { ThemeToggle, useThemeMode } from '@/features/theme-mode'
import { useWeather } from '@/features/weather-data'
import { WeatherDetails } from '@/features/weather-details'
import { WeatherVideo } from '@/features/weather-video'
import ErrorMessage from '@/shared/components/ErrorMessage'
import { useWeatherTheme } from '../hooks/useWeatherTheme'
import DashboardFooter from './DashboardFooter'
import DashboardHeader from './DashboardHeader'
import ForecastGrid from './ForecastGrid'
import LoadingState from './LoadingState'
import ProgressBar from './ProgressBar'
import '../styles/Dashboard.css'

/** Ghép các chức năng lại với nhau; không chứa giao diện chi tiết. */
export default function Dashboard() {
  const { location, notice, isLocating, selectLocation, locateMe } = useCurrentLocation()
  const { weather, error, isLoading, reload } = useWeather(location)
  const { favorites, isFavorite, toggleFavorite } = useFavorites()
  const [unit, setUnit] = useTemperatureUnit()
  const { isDark, toggleMode } = useThemeMode()
  const shownLocation = useNamedLocation(weather?.location)
  useWeatherTheme(weather?.forecast.current)

  const isUpdating = isLoading && Boolean(weather)

  return (
    <div className="dashboard">
      {isUpdating && <ProgressBar />}

      <DashboardHeader
        search={
          <SearchBar
            onSelect={selectLocation}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
        }
        actions={
          <>
            <LocateButton isLocating={isLocating} onClick={locateMe} />
            <UnitToggle unit={unit} onChange={setUnit} />
          </>
        }
        themeToggle={<ThemeToggle isDark={isDark} onToggle={toggleMode} />}
      />

      <FavoriteList
        favorites={favorites}
        activeId={location?.id}
        onSelect={selectLocation}
        onRemove={toggleFavorite}
      />

      <LocationNotice message={notice} />

      <main className="dashboard__main" aria-busy={isLoading}>
        {error && (
          <ErrorMessage
            message={`Không tải được thời tiết cho ${location.name}. ${error}`}
            onRetry={reload}
          />
        )}

        {!weather && isLoading && (
          <LoadingState
            message={
              location
                ? 'Đang tải dữ liệu thời tiết...'
                : 'Đang xác định vị trí của bạn...'
            }
          />
        )}

        {weather && (
          <ForecastGrid
            className={`forecast-grid--ready${isUpdating ? ' forecast-grid--updating' : ''}`}
            current={
              <CurrentWeather
                location={shownLocation}
                forecast={weather.forecast}
                unit={unit}
                media={<WeatherVideo forecast={weather.forecast} />}
                action={
                  !weather.location.isCurrent && (
                    <FavoriteButton
                      isActive={isFavorite(weather.location.id)}
                      onClick={() => toggleFavorite(weather.location)}
                    />
                  )
                }
              />
            }
            hourly={
              // key để thanh cuộn trở về đầu khi đổi thành phố
              <HourlyForecast
                key={weather.location.id}
                forecast={weather.forecast}
                unit={unit}
              />
            }
            daily={<DailyForecast forecast={weather.forecast} unit={unit} />}
            details={<WeatherDetails forecast={weather.forecast} />}
          />
        )}
      </main>

      <DashboardFooter />
    </div>
  )
}
