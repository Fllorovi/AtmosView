
import { useRef, useState } from 'react'

import LocationSearch from '../features/location/components/LocationSearch'
import Sidebar from '../shared/components/Sidebar'

import type { LocationSearchResult } from '../features/location/types/locationSearchResult'
import type { WeatherLocation } from '../features/weather/types/weatherLocation'
import type { WeatherData } from '../features/weather/types/weatherData'

import { getWeather } from '../features/weather/services/weatherService'
import CurrentWeather from '../features/weather/components/CurrentWeather'
import DailySlider from '../features/weather/components/DailySlider'

function App() {
  const [selectedLocation, setSelectedLocation] =
    useState<WeatherLocation | null>(null)

  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const requestId = useRef(0)

  async function handleLocationSelect(location: LocationSearchResult) {
    console.log('Выбран город:', location)

    const currentRequestId = ++requestId.current

    const weatherLocation: WeatherLocation = {
      name: location.name,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    }

    setSelectedLocation(weatherLocation)
    setWeather(null)
    setError(null)
    setIsLoading(true)

    try {
      const data = await getWeather(weatherLocation)

      console.log('Получены погодные данные:', data)

      if (currentRequestId !== requestId.current) {
        return
      }

      setWeather(data)
    } catch (error) {
      if (currentRequestId !== requestId.current) {
        return
      }

      console.error('Ошибка загрузки погоды:', error)
      setError('Не удалось загрузить погоду. Попробуйте ещё раз.')
    } finally {
      if (currentRequestId === requestId.current) {
        setIsLoading(false)
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-[1500px]">
          <LocationSearch onSelect={handleLocationSelect} />

          {selectedLocation && (
            <section className="mt-6">
              {isLoading && (
                <p className="mt-3 text-slate-400">
                  Загрузка погоды...
                </p>
              )}

              {error && (
                <p className="mt-3 text-red-400">
                  {error}
                </p>
              )}

              {weather && (
                <>
                  <CurrentWeather weather={weather} />

                  <DailySlider forecast={weather.daily} />
                </>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
