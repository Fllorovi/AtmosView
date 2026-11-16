
import type { WeatherData } from '../types/weatherData'
import type { WeatherCondition } from '../types/weatherCondition'

interface CurrentWeatherProps {
  weather: WeatherData
}

const conditionLabels: Record<WeatherCondition, string> = {
  clear: 'Ясно',
  'partly-cloudy': 'Переменная облачность',
  cloudy: 'Облачно',
  fog: 'Туман',
  drizzle: 'Морось',
  rain: 'Дождь',
  'heavy-rain': 'Сильный дождь',
  snow: 'Снег',
  'heavy-snow': 'Сильный снег',
  sleet: 'Мокрый снег',
  thunderstorm: 'Гроза',
  unknown: 'Нет данных',
}

const conditionSymbols: Record<WeatherCondition, string> = {
  clear: '☀',
  'partly-cloudy': '◒',
  cloudy: '☁',
  fog: '≋',
  drizzle: '☂',
  rain: '☂',
  'heavy-rain': '☂',
  snow: '❄',
  'heavy-snow': '❄',
  sleet: '❄',
  thunderstorm: '⚡',
  unknown: '—',
}

function formatTemperature(value: number) {
  const rounded = Math.round(value)

  if (rounded > 0) {
    return `+${rounded}°`
  }

  return `${rounded}°`
}

function CurrentWeather({ weather }: CurrentWeatherProps) {
  const { location, current } = weather

  // Первый элемент дневного прогноза — сегодняшний день
  const today = weather.daily[0]

  return (
    <section
      className={`
        relative mt-6 overflow-hidden rounded-2xl
        border border-white/10 p-6 sm:p-8
        ${
          current.isDay
            ? 'bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950'
            : 'bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-900'
        }
      `}
    >
      <div className="relative z-10">
        <p className="text-sm text-slate-400">
          ТЕКУЩАЯ ПОГОДА
        </p>

        <h2 className="mt-2 text-xl font-medium text-white">
          {location.name}, {location.country}
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
          <div className="flex items-center gap-4">
            <span
              className="text-6xl text-amber-300 sm:text-7xl"
              aria-label={conditionLabels[current.condition]}
            >
              {conditionSymbols[current.condition]}
            </span>

            <div>
              <p className="text-7xl font-light tracking-tight text-white sm:text-8xl">
                {formatTemperature(current.temperature)}
              </p>

              <p className="mt-3 text-lg text-slate-300">
                {conditionLabels[current.condition]}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Ощущается как{' '}
                {current.feelsLike !== null
                  ? formatTemperature(current.feelsLike)
                  : 'нет данных'}
              </p>

              {today && (
                <p className="mt-2 text-sm text-slate-400">
                  Макс. {formatTemperature(today.temperatureMax)}
                  {' · '}
                  Мин. {formatTemperature(today.temperatureMin)}
                </p>
              )}
            </div>
          </div>

          <div className="min-w-48 space-y-3 border-l border-white/10 pl-6">
            <div>
              <p className="text-xs text-slate-400">
                Влажность
              </p>
              <p className="text-lg text-white">
                {current.humidity !== null
                  ? `${current.humidity}%`
                  : 'Нет данных'}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Скорость ветра
              </p>
              <p className="text-lg text-white">
                {current.windSpeed !== null
                  ? `${current.windSpeed} км/ч`
                  : 'Нет данных'}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Давление
              </p>
              <p className="text-lg text-white">
                {current.pressure !== null
                  ? `${Math.round(current.pressure)} гПа`
                  : 'Нет данных'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="
          pointer-events-none absolute -right-16 -top-24
          h-72 w-72 rounded-full bg-sky-400/10 blur-3xl
        "
      />
    </section>
  )
}

export default CurrentWeather
